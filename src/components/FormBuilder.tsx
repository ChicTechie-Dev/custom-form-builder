import { useState } from 'react';
import { Plus, Save, Eye, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import type { FormField, FormFieldType } from '../lib/database.types';
import { supabase } from '../lib/supabase';
import FormPreview from './FormPreview';

const FIELD_TYPES: { type: FormFieldType; label: string; icon: string; description: string }[] = [
  { type: 'text', label: 'Text Input', icon: '📝', description: 'Single line text' },
  { type: 'email', label: 'Email', icon: '📧', description: 'Email address' },
  { type: 'password', label: 'Password', icon: '🔐', description: 'Secure password' },
  { type: 'number', label: 'Number', icon: '🔢', description: 'Numeric input' },
  { type: 'textarea', label: 'Text Area', icon: '📄', description: 'Multi-line text' },
  { type: 'select', label: 'Dropdown', icon: '📋', description: 'Multiple options' },
  { type: 'radio', label: 'Radio Button', icon: '🔘', description: 'Single choice' },
  { type: 'date', label: 'Date', icon: '📅', description: 'Date picker' },
  { type: 'checkbox', label: 'Checkbox', icon: '☑️', description: 'Yes/No option' },
  { type: 'file', label: 'File Upload', icon: '📎', description: 'Upload files' },
];

interface FormBuilderProps {
  onFormCreated: (formId: string) => void;
}

export default function FormBuilder({ onFormCreated }: FormBuilderProps) {
  const [formTitle, setFormTitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [fields, setFields] = useState<FormField[]>([]);
  const [draggedType, setDraggedType] = useState<FormFieldType | null>(null);
  const [editingField, setEditingField] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const handleDragStart = (type: FormFieldType) => {
    setDraggedType(type);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (draggedType) {
      const newField: FormField = {
        id: `field_${Date.now()}`,
        type: draggedType,
        label: `${draggedType.charAt(0).toUpperCase() + draggedType.slice(1)}`,
        placeholder: '',
        required: false,
        options: (draggedType === 'select' || draggedType === 'radio') ? ['Option 1', 'Option 2'] : undefined,
        fileConfig: draggedType === 'file' ? {
          acceptedTypes: ['.pdf', '.jpg', '.png', '.docx'],
          maxSize: 10,
          multiple: false
        } : undefined,
      };
      setFields([...fields, newField]);
      setDraggedType(null);
    }
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(field => field.id === id ? { ...field, ...updates } : field));
  };

  const removeField = (id: string) => {
    setFields(fields.filter(field => field.id !== id));
    setEditingField(null);
  };

  const moveField = (index: number, direction: 'up' | 'down') => {
    const newFields = [...fields];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex >= 0 && targetIndex < fields.length) {
      [newFields[index], newFields[targetIndex]] = [newFields[targetIndex], newFields[index]];
      setFields(newFields);
    }
  };

  const saveForm = async () => {
    if (!formTitle.trim() || fields.length === 0) {
      alert('Please add a title and at least one field');
      return;
    }

    setSaving(true);
    try {
      const { data, error } = await supabase
        .from('form_templates')
        .insert({
          title: formTitle,
          description: formDescription,
          fields: fields,
        })
        .select()
        .maybeSingle();

      if (error) throw error;
      if (data) {
        onFormCreated(data.id);
      }
    } catch (error) {
      console.error('Error saving form:', error);
      alert('Failed to save form');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      <div className="w-96 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 overflow-y-auto flex flex-col">
        <div className="mb-6">
          <h2 className="text-lg font-bold text-slate-900 mb-1">Field Library</h2>
          <p className="text-sm text-slate-500">Drag fields to the canvas</p>
        </div>

        <div className="grid grid-cols-2 gap-3 flex-1">
          {FIELD_TYPES.map(({ type, label, icon, description }) => (
            <div
              key={type}
              draggable
              onDragStart={() => handleDragStart(type)}
              className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-slate-200 cursor-move hover:border-blue-400 hover:shadow-lg hover:from-blue-50 hover:to-slate-100 transition-all group hover:scale-105 active:scale-95"
            >
              <div className="flex flex-col items-center text-center gap-2">
                <span className="text-2xl mb-1">{icon}</span>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 text-sm leading-tight mb-1">{label}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-200 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Form Title</label>
              <input
                type="text"
                placeholder="Enter your form title"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                className="w-full px-4 py-3 text-2xl font-bold text-slate-900 placeholder-slate-300 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description (Optional)</label>
              <input
                type="text"
                placeholder="Brief description of your form"
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                className="w-full px-4 py-3 text-slate-700 placeholder-slate-300 border border-slate-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Form Fields</h3>
                <p className="text-sm text-slate-500">{fields.length} field{fields.length !== 1 ? 's' : ''} added</p>
              </div>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium transition-colors"
              >
                <Eye className="w-4 h-4" />
                {showPreview ? 'Hide' : 'Show'} Preview
              </button>
            </div>

            <div
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              className={`min-h-96 border-2 border-dashed rounded-2xl p-6 transition-all ${
                draggedType
                  ? 'border-blue-400 bg-blue-50 shadow-lg'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              {fields.length === 0 ? (
                <div className="h-full flex items-center justify-center text-slate-400">
                  <div className="text-center">
                    <Plus className="w-16 h-16 mx-auto mb-4 opacity-40" />
                    <p className="text-lg font-medium">Drag fields here to build your form</p>
                    <p className="text-sm mt-1">Start by dragging any field from the library</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {fields.map((field, index) => (
                    <div
                      key={field.id}
                      className={`group relative bg-white border-2 rounded-xl p-5 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all ${
                        editingField === field.id ? 'border-blue-400 ring-2 ring-blue-200' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex flex-col gap-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => moveField(index, 'up')}
                            disabled={index === 0}
                            className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30 hover:bg-slate-100 rounded transition-colors"
                            title="Move up"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => moveField(index, 'down')}
                            disabled={index === fields.length - 1}
                            className="p-1 text-slate-400 hover:text-slate-600 disabled:opacity-30 hover:bg-slate-100 rounded transition-colors"
                            title="Move down"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex-1">
                          {editingField === field.id ? (
                            <div className="space-y-4">
                              <div>
                                <label className="text-xs font-semibold text-slate-600 mb-1 block">Field Label</label>
                                <input
                                  type="text"
                                  value={field.label}
                                  onChange={(e) => updateField(field.id, { label: e.target.value })}
                                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                  autoFocus
                                />
                              </div>

                              <div>
                                <label className="text-xs font-semibold text-slate-600 mb-1 block">Placeholder</label>
                                <input
                                  type="text"
                                  value={field.placeholder || ''}
                                  onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                  placeholder="e.g., Enter your name..."
                                />
                              </div>

                              {(field.type === 'select' || field.type === 'radio') && (
                                <div>
                                  <label className="text-xs font-semibold text-slate-600 mb-1 block">Options (one per line)</label>
                                  <textarea
                                    value={field.options?.join('\n') || ''}
                                    onChange={(e) => updateField(field.id, { options: e.target.value.split('\n').filter(Boolean) })}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    rows={3}
                                  />
                                </div>
                              )}

                              {field.type === 'file' && (
                                <div className="space-y-3">
                                  <div>
                                    <label className="text-xs font-semibold text-slate-600 mb-1 block">Accepted File Types</label>
                                    <input
                                      type="text"
                                      value={field.fileConfig?.acceptedTypes?.join(', ') || ''}
                                      onChange={(e) => updateField(field.id, { 
                                        fileConfig: { 
                                          ...field.fileConfig,
                                          acceptedTypes: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                                        }
                                      })}
                                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                      placeholder="e.g., .pdf, .jpg, .png, .docx"
                                    />
                                  </div>
                                  <div>
                                    <label className="text-xs font-semibold text-slate-600 mb-1 block">Max File Size (MB)</label>
                                    <input
                                      type="number"
                                      value={field.fileConfig?.maxSize || ''}
                                      onChange={(e) => updateField(field.id, { 
                                        fileConfig: { 
                                          ...field.fileConfig,
                                          maxSize: e.target.value ? parseInt(e.target.value) : undefined
                                        }
                                      })}
                                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                      placeholder="10"
                                      min="1"
                                      max="100"
                                    />
                                  </div>
                                  <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={field.fileConfig?.multiple || false}
                                      onChange={(e) => updateField(field.id, { 
                                        fileConfig: { 
                                          ...field.fileConfig,
                                          multiple: e.target.checked
                                        }
                                      })}
                                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                    />
                                    <span className="text-sm font-medium text-slate-700">Allow multiple files</span>
                                  </label>
                                </div>
                              )}

                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={field.required}
                                  onChange={(e) => updateField(field.id, { required: e.target.checked })}
                                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                                />
                                <span className="text-sm font-medium text-slate-700">Required field</span>
                              </label>

                              <div className="flex gap-2 pt-2">
                                <button
                                  onClick={() => setEditingField(null)}
                                  className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                  Done
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div onClick={() => setEditingField(field.id)} className="cursor-pointer">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                                  {FIELD_TYPES.find(f => f.type === field.type)?.icon} {field.type}
                                </span>
                                <p className="font-bold text-slate-900">{field.label}</p>
                                {field.required && <span className="text-red-500 text-lg leading-none">•</span>}
                              </div>
                              {field.placeholder && (
                                <p className="text-sm text-slate-500">{field.placeholder}</p>
                              )}
                              {field.type === 'file' && field.fileConfig && (
                                <div className="text-sm text-slate-500 mt-1">
                                  {field.fileConfig.acceptedTypes && field.fileConfig.acceptedTypes.length > 0 && (
                                    <p>Accepts: {field.fileConfig.acceptedTypes.join(', ')}</p>
                                  )}
                                  {field.fileConfig.maxSize && (
                                    <p>Max size: {field.fileConfig.maxSize}MB</p>
                                  )}
                                  {field.fileConfig.multiple && (
                                    <p>Multiple files allowed</p>
                                  )}
                                </div>
                              )}
                              <p className="text-xs text-slate-400 mt-2">Click to edit</p>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {editingField !== field.id && (
                            <button
                              onClick={() => removeField(field.id)}
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete field"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={saveForm}
              disabled={saving || !formTitle.trim() || fields.length === 0}
              className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md"
            >
              <Save className="w-5 h-5" />
              {saving ? 'Saving...' : 'Save & Continue'}
            </button>
          </div>
        </div>
      </div>

      {showPreview && fields.length > 0 && (
        <div className="w-96 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 overflow-y-auto flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-1">Live Preview</h3>
          <p className="text-sm text-slate-500 mb-6">See how your form looks</p>
          <div className="flex-1">
            <FormPreview formTitle={formTitle} formDescription={formDescription} fields={fields} />
          </div>
        </div>
      )}
    </div>
  );
}
