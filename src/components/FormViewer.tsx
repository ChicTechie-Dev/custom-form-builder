import { useState, useEffect, useRef } from 'react';
import { Download, CheckCircle, ArrowLeft } from 'lucide-react';
import type { FormField } from '../lib/database.types';
import { supabase } from '../lib/supabase';
import html2canvas from 'html2canvas';
import DownloadModal from './DownloadModal';

interface FormViewerProps {
  formId: string;
  onBack: () => void;
}

export default function FormViewer({ formId, onBack }: FormViewerProps) {
  const [formData, setFormData] = useState<{
    title: string;
    description: string | null;
    fields: FormField[];
  } | null>(null);
  const [values, setValues] = useState<Record<string, string | boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadForm();
  }, [formId]);

  const loadForm = async () => {
    try {
      const { data, error } = await supabase
        .from('form_templates')
        .select('title, description, fields')
        .eq('id', formId)
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setFormData(data);
      }
    } catch (error) {
      console.error('Error loading form:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData) return;

    const requiredFields = formData.fields.filter(f => f.required);
    const missingFields = requiredFields.filter(f => !values[f.id]);

    if (missingFields.length > 0) {
      alert('Please fill in all required fields');
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await supabase
        .from('form_submissions')
        .insert({
          form_template_id: formId,
          data: values,
        });

      if (error) throw error;
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form');
    } finally {
      setSubmitting(false);
    }
  };

  const downloadAsImage = async () => {
    if (!formRef.current) return;

    try {
      const canvas = await html2canvas(formRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true,
      });

      const link = document.createElement('a');
      link.download = `${formData?.title || 'form'}-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Error downloading form:', error);
      alert('Failed to download form');
    }
  };



  const renderField = (field: FormField) => {
    const value = values[field.id] || '';

    switch (field.type) {
      case 'text':
      case 'email':
      case 'number':
      case 'password':
        return (
          <input
            type={field.type}
            value={value as string}
            onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
            placeholder={field.placeholder}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
        );

      case 'textarea':
        return (
          <textarea
            value={value as string}
            onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
            placeholder={field.placeholder}
            required={field.required}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
          />
        );

      case 'select':
        return (
          <select
            value={value as string}
            onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          >
            <option value="">Select an option</option>
            {field.options?.map((option, idx) => (
              <option key={idx} value={option}>
                {option}
              </option>
            ))}
          </select>
        );

      case 'date':
        return (
          <input
            type="date"
            value={value as string}
            onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
            required={field.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
          />
        );

      case 'radio':
        return (
          <div className="space-y-2">
            {field.options?.map((option, idx) => (
              <label key={idx} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={field.id}
                  value={option}
                  checked={value === option}
                  onChange={(e) => setValues({ ...values, [field.id]: e.target.value })}
                  required={field.required}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{option}</span>
              </label>
            ))}
          </div>
        );

      case 'checkbox':
        return (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={value as boolean}
              onChange={(e) => setValues({ ...values, [field.id]: e.target.checked })}
              required={field.required}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <span className="text-sm text-gray-700">{field.placeholder || 'Check this box'}</span>
          </label>
        );

      case 'file':
        return (
          <div className="space-y-2">
            <input
              type="file"
              multiple={field.fileConfig?.multiple}
              accept={field.fileConfig?.acceptedTypes?.join(',')}
              onChange={(e) => {
                const files = e.target.files;
                if (files) {
                  const fileNames = Array.from(files).map(f => f.name).join(', ');
                  setValues({ ...values, [field.id]: fileNames });
                }
              }}
              required={field.required}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-sm file:bg-gray-50 file:text-gray-700"
            />
            {field.fileConfig && (
              <div className="text-xs text-gray-500 space-y-1">
                {field.fileConfig.acceptedTypes && field.fileConfig.acceptedTypes.length > 0 && (
                  <p>Accepted: {field.fileConfig.acceptedTypes.join(', ')}</p>
                )}
                {field.fileConfig.maxSize && (
                  <p>Max size: {field.fileConfig.maxSize}MB</p>
                )}
                {field.fileConfig.multiple && (
                  <p>Multiple files allowed</p>
                )}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (!formData) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg text-slate-600">Loading form...</div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <CheckCircle className="w-16 h-16 mx-auto text-green-500 mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Form Submitted Successfully</h2>
            <p className="text-gray-600 mb-8">
              Your response has been received and recorded. You can download a copy of your submission.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={downloadAsImage}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Form
              </button>
              <button
                onClick={() => setShowDownloadModal(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-md"
              >
                <Download className="w-4 h-4" />
                Download Code
              </button>
              <button
                onClick={onBack}
                className="inline-flex items-center justify-center gap-2 px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Create Another
              </button>
            </div>
          </div>
        </div>

        {formData && (
          <DownloadModal
            isOpen={showDownloadModal}
            onClose={() => setShowDownloadModal(false)}
            formTemplate={{
              title: formData.title,
              description: formData.description,
              fields: formData.fields
            }}
          />
        )}

        <div ref={formRef} className="fixed -left-[9999px] top-0">
          <div className="bg-white p-12 w-[800px]">
            <div className="mb-8 border-b border-slate-200 pb-6">
              <h1 className="text-4xl font-bold text-slate-900 mb-3">{formData.title}</h1>
              {formData.description && (
                <p className="text-lg text-slate-600">{formData.description}</p>
              )}
            </div>
            <div className="space-y-6">
              {formData.fields.map((field) => (
                <div key={field.id} className="border-b border-slate-100 pb-6 last:border-0">
                  <label className="block mb-3">
                    <span className="text-lg font-semibold text-slate-900">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </span>
                  </label>
                  <div className="text-base text-slate-700 bg-slate-50 px-4 py-3 rounded-lg min-h-[48px] flex items-center">
                    {field.type === 'checkbox'
                      ? (values[field.id] ? '☑ Yes' : '☐ No')
                      : values[field.id] || '—'}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-slate-200 text-sm text-slate-500">
              Submitted on {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Builder
        </button>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <div className="mb-8 pb-6 border-b border-gray-100">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{formData.title}</h1>
                {formData.description && (
                  <p className="text-gray-600">{formData.description}</p>
                )}
              </div>
              <button
                onClick={() => setShowDownloadModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                title="Download complete form code"
              >
                <Download className="w-4 h-4" />
                Download Code
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {formData.fields.map((field) => (
                <div key={field.id} className="space-y-2">
                  <label className="block">
                    <span className="text-sm font-medium text-gray-900">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </span>
                  </label>
                  {renderField(field)}
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-100">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Form'}
              </button>
            </div>
          </form>
        </div>
      </div>

      {formData && (
        <DownloadModal
          isOpen={showDownloadModal}
          onClose={() => setShowDownloadModal(false)}
          formTemplate={{
            title: formData.title,
            description: formData.description,
            fields: formData.fields
          }}
        />
      )}
    </div>
  );
}
