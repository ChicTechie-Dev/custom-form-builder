import { Download, X, Code, FileText } from 'lucide-react';
import { downloadFormCode, type FormTemplate } from '../lib/codeGenerator';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  formTemplate: FormTemplate;
}

export default function DownloadModal({ isOpen, onClose, formTemplate }: DownloadModalProps) {
  if (!isOpen) return null;

  const handleDownload = (type: 'html' | 'react') => {
    downloadFormCode(formTemplate, type);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Download Form Code</h2>
            <p className="text-gray-600 mt-1">Choose your preferred format</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {/* HTML/CSS/JS Option */}
          <div 
            onClick={() => handleDownload('html')}
            className="group cursor-pointer bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <FileText className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">HTML/CSS/JS</h3>
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-md text-xs font-medium">
                    Standalone
                  </span>
                </div>
                <p className="text-gray-600 mb-3">
                  Complete HTML file with embedded CSS and JavaScript. Ready to use anywhere without dependencies.
                </p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>✓ Self-contained HTML file</li>
                  <li>✓ Beautiful styling included</li>
                  <li>✓ Form validation & submission handling</li>
                  <li>✓ Works on any web server</li>
                </ul>
              </div>
              <div className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <Download className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* React Component Option */}
          <div 
            onClick={() => handleDownload('react')}
            className="group cursor-pointer bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                <Code className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-xl font-bold text-gray-900">React Component</h3>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-md text-xs font-medium">
                    2 Files
                  </span>
                </div>
                <p className="text-gray-600 mb-3">
                  React component with state management using useState hooks. Perfect for React applications.
                </p>
                <ul className="text-sm text-gray-500 space-y-1">
                  <li>✓ Modern React functional component</li>
                  <li>✓ State management with useState</li>
                  <li>✓ Separate CSS file for styling</li>
                  <li>✓ Form validation & error handling</li>
                  <li>✓ TypeScript compatible</li>
                </ul>
              </div>
              <div className="text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <Download className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 pb-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 mb-2">Form Details</h4>
            <div className="text-sm text-gray-600 space-y-1">
              <p><strong>Title:</strong> {formTemplate.title}</p>
              <p><strong>Fields:</strong> {formTemplate.fields.length} field{formTemplate.fields.length !== 1 ? 's' : ''}</p>
              <p><strong>Required Fields:</strong> {formTemplate.fields.filter(f => f.required).length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}