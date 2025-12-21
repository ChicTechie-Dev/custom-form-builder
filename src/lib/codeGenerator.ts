import type { FormField } from './database.types';

export interface FormTemplate {
  title: string;
  description: string | null;
  fields: FormField[];
}

export function generateFormHTML(formTemplate: FormTemplate): string {
  const generateFieldHTML = (field: FormField): string => {
    const required = field.required ? 'required' : '';
    const placeholder = field.placeholder ? `placeholder="${field.placeholder}"` : '';
    
    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        return `
          <div class="field-group">
            <label for="${field.id}" class="field-label">
              ${field.label}
              ${field.required ? '<span class="required">*</span>' : ''}
            </label>
            <input 
              type="${field.type}" 
              id="${field.id}" 
              name="${field.id}" 
              ${placeholder} 
              ${required}
              class="form-input"
            />
          </div>`;
      
      case 'textarea':
        return `
          <div class="field-group">
            <label for="${field.id}" class="field-label">
              ${field.label}
              ${field.required ? '<span class="required">*</span>' : ''}
            </label>
            <textarea 
              id="${field.id}" 
              name="${field.id}" 
              ${placeholder} 
              ${required}
              rows="4"
              class="form-textarea"
            ></textarea>
          </div>`;
      
      case 'select':
        const selectOptions = field.options?.map(option => 
          `<option value="${option}">${option}</option>`
        ).join('\n            ') || '';
        return `
          <div class="field-group">
            <label for="${field.id}" class="field-label">
              ${field.label}
              ${field.required ? '<span class="required">*</span>' : ''}
            </label>
            <select 
              id="${field.id}" 
              name="${field.id}" 
              ${required}
              class="form-select"
            >
              <option value="">Select an option</option>
              ${selectOptions}
            </select>
          </div>`;
      
      case 'radio':
        const radioOptions = field.options?.map((option) => 
          `<label class="radio-option">
            <input type="radio" name="${field.id}" value="${option}" ${required} />
            <span class="radio-label">${option}</span>
          </label>`
        ).join('\n            ') || '';
        return `
          <div class="field-group">
            <fieldset class="radio-group">
              <legend class="field-label">
                ${field.label}
                ${field.required ? '<span class="required">*</span>' : ''}
              </legend>
              ${radioOptions}
            </fieldset>
          </div>`;
      
      case 'checkbox':
        return `
          <div class="field-group">
            <label class="checkbox-container">
              <input 
                type="checkbox" 
                id="${field.id}" 
                name="${field.id}" 
                ${required}
                class="form-checkbox"
              />
              <span class="checkbox-label">${field.label}</span>
              ${field.required ? '<span class="required">*</span>' : ''}
            </label>
          </div>`;
      
      case 'date':
        return `
          <div class="field-group">
            <label for="${field.id}" class="field-label">
              ${field.label}
              ${field.required ? '<span class="required">*</span>' : ''}
            </label>
            <input 
              type="date" 
              id="${field.id}" 
              name="${field.id}" 
              ${required}
              class="form-input"
            />
          </div>`;
      
      case 'file':
        const accept = field.fileConfig?.acceptedTypes?.join(',') || '';
        const multiple = field.fileConfig?.multiple ? 'multiple' : '';
        return `
          <div class="field-group">
            <label for="${field.id}" class="field-label">
              ${field.label}
              ${field.required ? '<span class="required">*</span>' : ''}
            </label>
            <input 
              type="file" 
              id="${field.id}" 
              name="${field.id}" 
              ${accept ? `accept="${accept}"` : ''}
              ${multiple}
              ${required}
              class="form-file"
            />
            ${field.fileConfig ? `
            <div class="file-info">
              ${field.fileConfig.acceptedTypes ? `<p>Accepted: ${field.fileConfig.acceptedTypes.join(', ')}</p>` : ''}
              ${field.fileConfig.maxSize ? `<p>Max size: ${field.fileConfig.maxSize}MB</p>` : ''}
            </div>` : ''}
          </div>`;
      
      default:
        return '';
    }
  };

  const fieldsHTML = formTemplate.fields.map(generateFieldHTML).join('\n        ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${formTemplate.title}</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }

        .form-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 40px;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .form-header {
            text-align: center;
            margin-bottom: 40px;
            padding-bottom: 30px;
            border-bottom: 2px solid #f0f0f0;
        }

        .form-title {
            font-size: 2.5rem;
            font-weight: 700;
            color: #2d3748;
            margin-bottom: 10px;
        }

        .form-description {
            font-size: 1.1rem;
            color: #718096;
            line-height: 1.6;
        }

        .form-body {
            display: grid;
            gap: 25px;
        }

        .field-group {
            position: relative;
        }

        .field-label {
            display: block;
            font-weight: 600;
            color: #2d3748;
            margin-bottom: 8px;
            font-size: 0.95rem;
        }

        .required {
            color: #e53e3e;
            margin-left: 4px;
        }

        .form-input,
        .form-textarea,
        .form-select {
            width: 100%;
            padding: 12px 16px;
            border: 2px solid #e2e8f0;
            border-radius: 8px;
            font-size: 1rem;
            transition: all 0.2s ease;
            background-color: #fff;
        }

        .form-input:focus,
        .form-textarea:focus,
        .form-select:focus {
            outline: none;
            border-color: #667eea;
            box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
            transform: translateY(-1px);
        }

        .form-textarea {
            resize: vertical;
            min-height: 100px;
        }

        .radio-group {
            border: none;
            padding: 0;
        }

        .radio-option {
            display: flex;
            align-items: center;
            margin: 8px 0;
            cursor: pointer;
            padding: 8px 12px;
            border-radius: 6px;
            transition: background-color 0.2s ease;
        }

        .radio-option:hover {
            background-color: #f7fafc;
        }

        .radio-option input[type="radio"] {
            margin-right: 12px;
            transform: scale(1.2);
        }

        .radio-label {
            font-size: 0.95rem;
            color: #4a5568;
        }

        .checkbox-container {
            display: flex;
            align-items: flex-start;
            cursor: pointer;
            padding: 12px;
            border-radius: 8px;
            transition: background-color 0.2s ease;
        }

        .checkbox-container:hover {
            background-color: #f7fafc;
        }

        .form-checkbox {
            margin-right: 12px;
            margin-top: 2px;
            transform: scale(1.2);
        }

        .checkbox-label {
            font-size: 0.95rem;
            color: #4a5568;
            line-height: 1.5;
        }

        .form-file {
            width: 100%;
            padding: 12px;
            border: 2px dashed #cbd5e0;
            border-radius: 8px;
            background-color: #f7fafc;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .form-file:hover {
            border-color: #667eea;
            background-color: #edf2f7;
        }

        .file-info {
            margin-top: 8px;
            font-size: 0.8rem;
            color: #718096;
        }

        .submit-button {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 16px 32px;
            border: none;
            border-radius: 12px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            width: 100%;
            margin-top: 30px;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .submit-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
        }

        .submit-button:active {
            transform: translateY(0);
        }

        .success-message {
            display: none;
            text-align: center;
            padding: 30px;
            background-color: #f0fff4;
            border: 2px solid #9ae6b4;
            border-radius: 12px;
            margin-top: 20px;
            color: #276749;
        }

        .success-message.show {
            display: block;
            animation: slideIn 0.5s ease;
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @media (max-width: 768px) {
            .form-container {
                padding: 20px;
            }

            .form-title {
                font-size: 2rem;
            }
        }
    </style>
</head>
<body>
    <div class="form-container">
        <div class="form-header">
            <h1 class="form-title">${formTemplate.title}</h1>
            ${formTemplate.description ? `<p class="form-description">${formTemplate.description}</p>` : ''}
        </div>

        <form id="dynamicForm" class="form-body">
            ${fieldsHTML}

            <button type="submit" class="submit-button">
                Submit Form
            </button>
        </form>

        <div id="successMessage" class="success-message">
            <h3>🎉 Form Submitted Successfully!</h3>
            <p>Thank you for your submission. Your response has been recorded.</p>
        </div>
    </div>

    <script>
        document.getElementById('dynamicForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const requiredFields = this.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#e53e3e';
                    field.style.boxShadow = '0 0 0 3px rgba(229, 62, 62, 0.1)';
                } else {
                    field.style.borderColor = '#e2e8f0';
                    field.style.boxShadow = 'none';
                }
            });

            if (!isValid) {
                alert('Please fill in all required fields.');
                return;
            }

            // Collect form data
            const formData = new FormData(this);
            const data = {};
            
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }

            // Show success message
            this.style.display = 'none';
            document.getElementById('successMessage').classList.add('show');
            
            // Here you can add code to send data to your server
            console.log('Form submitted with data:', data);
            
            // Optional: Send to server
            // fetch('/submit-form', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify(data)
            // });
        });

        // Add smooth focus animations
        document.querySelectorAll('.form-input, .form-textarea, .form-select').forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.style.transform = 'scale(1)';
            });
        });
    </script>
</body>
</html>`;
}

export function generateReactComponent(formTemplate: FormTemplate): string {
  const generateReactField = (field: FormField): string => {
    const fieldName = field.id.replace(/[^a-zA-Z0-9]/g, '');
    
    switch (field.type) {
      case 'text':
      case 'email':
      case 'password':
      case 'number':
        return `
          <div className="field-group">
            <label htmlFor="${field.id}" className="field-label">
              ${field.label}
              ${field.required ? '<span className="required">*</span>' : ''}
            </label>
            <input
              type="${field.type}"
              id="${field.id}"
              name="${field.id}"
              value={formData.${fieldName} || ''}
              onChange={(e) => setFormData({...formData, ${fieldName}: e.target.value})}
              placeholder="${field.placeholder || ''}"
              ${field.required ? 'required' : ''}
              className="form-input"
            />
          </div>`;
      
      case 'textarea':
        return `
          <div className="field-group">
            <label htmlFor="${field.id}" className="field-label">
              ${field.label}
              ${field.required ? '<span className="required">*</span>' : ''}
            </label>
            <textarea
              id="${field.id}"
              name="${field.id}"
              value={formData.${fieldName} || ''}
              onChange={(e) => setFormData({...formData, ${fieldName}: e.target.value})}
              placeholder="${field.placeholder || ''}"
              ${field.required ? 'required' : ''}
              rows={4}
              className="form-textarea"
            />
          </div>`;
      
      case 'select':
        const selectOptions = field.options?.map(option => 
          `              <option value="${option}">${option}</option>`
        ).join('\n') || '';
        return `
          <div className="field-group">
            <label htmlFor="${field.id}" className="field-label">
              ${field.label}
              ${field.required ? '<span className="required">*</span>' : ''}
            </label>
            <select
              id="${field.id}"
              name="${field.id}"
              value={formData.${fieldName} || ''}
              onChange={(e) => setFormData({...formData, ${fieldName}: e.target.value})}
              ${field.required ? 'required' : ''}
              className="form-select"
            >
              <option value="">Select an option</option>
${selectOptions}
            </select>
          </div>`;
      
      case 'radio':
        const radioOptions = field.options?.map((option) => 
          `              <label className="radio-option">
                <input
                  type="radio"
                  name="${field.id}"
                  value="${option}"
                  checked={formData.${fieldName} === '${option}'}
                  onChange={(e) => setFormData({...formData, ${fieldName}: e.target.value})}
                  ${field.required ? 'required' : ''}
                />
                <span className="radio-label">${option}</span>
              </label>`
        ).join('\n') || '';
        return `
          <div className="field-group">
            <fieldset className="radio-group">
              <legend className="field-label">
                ${field.label}
                ${field.required ? '<span className="required">*</span>' : ''}
              </legend>
${radioOptions}
            </fieldset>
          </div>`;
      
      case 'checkbox':
        return `
          <div className="field-group">
            <label className="checkbox-container">
              <input
                type="checkbox"
                id="${field.id}"
                name="${field.id}"
                checked={formData.${fieldName} || false}
                onChange={(e) => setFormData({...formData, ${fieldName}: e.target.checked})}
                ${field.required ? 'required' : ''}
                className="form-checkbox"
              />
              <span className="checkbox-label">${field.label}</span>
              ${field.required ? '<span className="required">*</span>' : ''}
            </label>
          </div>`;
      
      case 'date':
        return `
          <div className="field-group">
            <label htmlFor="${field.id}" className="field-label">
              ${field.label}
              ${field.required ? '<span className="required">*</span>' : ''}
            </label>
            <input
              type="date"
              id="${field.id}"
              name="${field.id}"
              value={formData.${fieldName} || ''}
              onChange={(e) => setFormData({...formData, ${fieldName}: e.target.value})}
              ${field.required ? 'required' : ''}
              className="form-input"
            />
          </div>`;
      
      case 'file':
        return `
          <div className="field-group">
            <label htmlFor="${field.id}" className="field-label">
              ${field.label}
              ${field.required ? '<span className="required">*</span>' : ''}
            </label>
            <input
              type="file"
              id="${field.id}"
              name="${field.id}"
              onChange={(e) => {
                const files = e.target.files;
                if (files) {
                  const fileNames = Array.from(files).map(f => f.name).join(', ');
                  setFormData({...formData, ${fieldName}: fileNames});
                }
              }}
              ${field.fileConfig?.multiple ? 'multiple' : ''}
              ${field.fileConfig?.acceptedTypes ? `accept="${field.fileConfig.acceptedTypes.join(',')}"` : ''}
              ${field.required ? 'required' : ''}
              className="form-file"
            />
            ${field.fileConfig ? `
            <div className="file-info">
              ${field.fileConfig.acceptedTypes ? `<p>Accepted: ${field.fileConfig.acceptedTypes.join(', ')}</p>` : ''}
              ${field.fileConfig.maxSize ? `<p>Max size: ${field.fileConfig.maxSize}MB</p>` : ''}
            </div>` : ''}
          </div>`;
      
      default:
        return '';
    }
  };

  const fieldsJSX = formTemplate.fields.map(generateReactField).join('\n        ');
  
  // Generate initial state object
  const initialState = formTemplate.fields.map(field => {
    const fieldName = field.id.replace(/[^a-zA-Z0-9]/g, '');
    const defaultValue = field.type === 'checkbox' ? 'false' : "''";
    return `    ${fieldName}: ${defaultValue}`;
  }).join(',\n');

  return `import React, { useState } from 'react';
import './FormStyles.css'; // Import the CSS file

const ${formTemplate.title.replace(/[^a-zA-Z0-9]/g, '')}Form = () => {
  const [formData, setFormData] = useState({
${initialState}
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    const requiredFields = ${JSON.stringify(formTemplate.fields.filter(f => f.required).map(f => f.id.replace(/[^a-zA-Z0-9]/g, '')))};
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      alert('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Replace this with your actual form submission logic
      console.log('Form submitted with data:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
${initialState}
    });
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="form-container">
        <div className="success-message show">
          <h3>🎉 Form Submitted Successfully!</h3>
          <p>Thank you for your submission. Your response has been recorded.</p>
          <button 
            onClick={resetForm}
            className="submit-button"
            style={{ marginTop: '20px' }}
          >
            Submit Another Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-header">
        <h1 className="form-title">${formTemplate.title}</h1>
        ${formTemplate.description ? `<p className="form-description">${formTemplate.description}</p>` : ''}
      </div>

      <form onSubmit={handleSubmit} className="form-body">
        ${fieldsJSX}

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="submit-button"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Form'}
        </button>
      </form>
    </div>
  );
};

export default ${formTemplate.title.replace(/[^a-zA-Z0-9]/g, '')}Form;`;
}

export function generateFormStyles(): string {
  return `/* FormStyles.css */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  line-height: 1.6;
  color: #333;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}

.form-container {
  max-width: 800px;
  margin: 0 auto;
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.form-header {
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 2px solid #f0f0f0;
}

.form-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 10px;
}

.form-description {
  font-size: 1.1rem;
  color: #718096;
  line-height: 1.6;
}

.form-body {
  display: grid;
  gap: 25px;
}

.field-group {
  position: relative;
}

.field-label {
  display: block;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
  font-size: 0.95rem;
}

.required {
  color: #e53e3e;
  margin-left: 4px;
}

.form-input,
.form-textarea,
.form-select {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 1rem;
  transition: all 0.2s ease;
  background-color: #fff;
}

.form-input:focus,
.form-textarea:focus,
.form-select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  transform: translateY(-1px);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.radio-group {
  border: none;
  padding: 0;
}

.radio-option {
  display: flex;
  align-items: center;
  margin: 8px 0;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 6px;
  transition: background-color 0.2s ease;
}

.radio-option:hover {
  background-color: #f7fafc;
}

.radio-option input[type="radio"] {
  margin-right: 12px;
  transform: scale(1.2);
}

.radio-label {
  font-size: 0.95rem;
  color: #4a5568;
}

.checkbox-container {
  display: flex;
  align-items: flex-start;
  cursor: pointer;
  padding: 12px;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.checkbox-container:hover {
  background-color: #f7fafc;
}

.form-checkbox {
  margin-right: 12px;
  margin-top: 2px;
  transform: scale(1.2);
}

.checkbox-label {
  font-size: 0.95rem;
  color: #4a5568;
  line-height: 1.5;
}

.form-file {
  width: 100%;
  padding: 12px;
  border: 2px dashed #cbd5e0;
  border-radius: 8px;
  background-color: #f7fafc;
  cursor: pointer;
  transition: all 0.2s ease;
}

.form-file:hover {
  border-color: #667eea;
  background-color: #edf2f7;
}

.file-info {
  margin-top: 8px;
  font-size: 0.8rem;
  color: #718096;
}

.submit-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 16px 32px;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 100%;
  margin-top: 30px;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.submit-button:active {
  transform: translateY(0);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.success-message {
  display: none;
  text-align: center;
  padding: 30px;
  background-color: #f0fff4;
  border: 2px solid #9ae6b4;
  border-radius: 12px;
  margin-top: 20px;
  color: #276749;
}

.success-message.show {
  display: block;
  animation: slideIn 0.5s ease;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .form-container {
    padding: 20px;
  }

  .form-title {
    font-size: 2rem;
  }
}`;
}

export function downloadFormCode(formTemplate: FormTemplate, type: 'html' | 'react' = 'html') {
  if (type === 'html') {
    const htmlCode = generateFormHTML(formTemplate);
    const blob = new Blob([htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${formTemplate.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_form.html`;
    link.style.display = 'none';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
  } else if (type === 'react') {
    // Create a zip file with both the React component and CSS
    const reactCode = generateReactComponent(formTemplate);
    const cssCode = generateFormStyles();
    
    // For simplicity, we'll download them as separate files
    // You could use JSZip library for a proper zip file
    
    // Download React component
    const reactBlob = new Blob([reactCode], { type: 'text/javascript' });
    const reactUrl = URL.createObjectURL(reactBlob);
    
    const reactLink = document.createElement('a');
    reactLink.href = reactUrl;
    reactLink.download = `${formTemplate.title.replace(/[^a-z0-9]/gi, '_')}Form.jsx`;
    reactLink.style.display = 'none';
    
    document.body.appendChild(reactLink);
    reactLink.click();
    document.body.removeChild(reactLink);
    
    URL.revokeObjectURL(reactUrl);
    
    // Download CSS file
    setTimeout(() => {
      const cssBlob = new Blob([cssCode], { type: 'text/css' });
      const cssUrl = URL.createObjectURL(cssBlob);
      
      const cssLink = document.createElement('a');
      cssLink.href = cssUrl;
      cssLink.download = 'FormStyles.css';
      cssLink.style.display = 'none';
      
      document.body.appendChild(cssLink);
      cssLink.click();
      document.body.removeChild(cssLink);
      
      URL.revokeObjectURL(cssUrl);
    }, 500);
  }
}