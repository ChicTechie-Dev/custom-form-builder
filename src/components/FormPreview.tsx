import type { FormField } from '../lib/database.types';

interface FormPreviewProps {
  formTitle: string;
  formDescription: string;
  fields: FormField[];
}

export default function FormPreview({ formTitle, formDescription, fields }: FormPreviewProps) {
  return (
    <div className="space-y-6">
      {formTitle && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 truncate">{formTitle}</h2>
          {formDescription && (
            <p className="text-sm text-slate-600 mt-1 line-clamp-2">{formDescription}</p>
          )}
        </div>
      )}

      <div className="space-y-4">
        {fields.map((field) => (
          <div key={field.id} className="space-y-2">
            <label className="block text-sm font-semibold text-slate-900">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>

            {field.type === 'text' && (
              <input
                type="text"
                placeholder={field.placeholder}
                disabled
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500"
              />
            )}

            {field.type === 'email' && (
              <input
                type="email"
                placeholder={field.placeholder}
                disabled
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500"
              />
            )}

            {field.type === 'password' && (
              <input
                type="password"
                placeholder="•••••••"
                disabled
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500"
              />
            )}

            {field.type === 'number' && (
              <input
                type="number"
                placeholder={field.placeholder}
                disabled
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500"
              />
            )}

            {field.type === 'textarea' && (
              <textarea
                placeholder={field.placeholder}
                disabled
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500"
              />
            )}

            {field.type === 'select' && (
              <select disabled className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500">
                <option>Select...</option>
                {field.options?.map((option, idx) => (
                  <option key={idx} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            )}

            {field.type === 'radio' && (
              <div className="space-y-2">
                {field.options?.map((option, idx) => (
                  <div key={idx} className="flex items-center">
                    <input
                      type="radio"
                      name={field.id}
                      disabled
                      className="w-4 h-4 border-slate-300 text-slate-400"
                    />
                    <span className="ml-2 text-sm text-slate-600">{option}</span>
                  </div>
                ))}
              </div>
            )}

            {field.type === 'date' && (
              <input
                type="date"
                disabled
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500"
              />
            )}

            {field.type === 'checkbox' && (
              <div className="flex items-center">
                <input
                  type="checkbox"
                  disabled
                  className="w-4 h-4 border-slate-300 rounded text-slate-400"
                />
                <span className="ml-2 text-sm text-slate-600">{field.placeholder || 'Checkbox'}</span>
              </div>
            )}

            {field.type === 'file' && (
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="file"
                    disabled
                    multiple={field.fileConfig?.multiple}
                    accept={field.fileConfig?.acceptedTypes?.join(',')}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-500 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:font-medium file:bg-slate-200 file:text-slate-700"
                  />
                </div>
                {field.fileConfig && (
                  <div className="text-xs text-slate-500 space-y-1">
                    {field.fileConfig.acceptedTypes && field.fileConfig.acceptedTypes.length > 0 && (
                      <p>Accepted types: {field.fileConfig.acceptedTypes.join(', ')}</p>
                    )}
                    {field.fileConfig.maxSize && (
                      <p>Maximum size: {field.fileConfig.maxSize}MB per file</p>
                    )}
                    {field.fileConfig.multiple && (
                      <p>Multiple files allowed</p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      <button disabled className="w-full px-4 py-2 bg-blue-100 text-blue-700 rounded-lg font-medium text-sm cursor-not-allowed">
        Preview Mode
      </button>
    </div>
  );
}
