import React, { useEffect } from 'react';

const FormStep = ({ stepData, register, errors, setValue, formData }) => {
  // Set default values when component mounts
  useEffect(() => {
    stepData.fields.forEach(field => {
      if (field.defaultValue !== undefined && !formData[field.name]) {
        setValue(field.name, field.defaultValue);
      } else if (formData[field.name] !== undefined) {
        setValue(field.name, formData[field.name]);
      }
    });
  }, [stepData, setValue, formData]);

  const renderField = (field) => {
    const fieldProps = {
      ...register(field.name, {
        required: field.required ? `${field.label} is required` : false,
        min: field.min ? { value: field.min, message: `Minimum value is ${field.min}` } : undefined,
        max: field.max ? { value: field.max, message: `Maximum value is ${field.max}` } : undefined,
        pattern: field.pattern ? { value: new RegExp(field.pattern), message: 'Invalid format' } : undefined
      })
    };

    switch (field.type) {
      case 'select':
        return (
          <select
            {...fieldProps}
            className="form-input"
          >
            <option value="">Select {field.label}</option>
            {field.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'checkbox':
        return (
          <div className="flex items-center">
            <input
              {...fieldProps}
              type="checkbox"
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="ml-2 text-sm text-gray-700">
              Yes
            </label>
          </div>
        );

      case 'number':
        return (
          <input
            {...fieldProps}
            type="number"
            min={field.min}
            max={field.max}
            step={field.step || 1}
            className="form-input"
            placeholder={`Enter ${field.label.toLowerCase()}`}
          />
        );

      case 'text':
      default:
        return (
          <input
            {...fieldProps}
            type="text"
            className="form-input"
            placeholder={`Enter ${field.label.toLowerCase()}`}
          />
        );
    }
  };

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {stepData.title}
        </h2>
        <p className="text-gray-600">
          {stepData.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {stepData.fields.map((field, index) => (
          <div key={field.name} className={field.type === 'checkbox' ? 'md:col-span-2' : ''}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            
            {renderField(field)}
            
            {errors[field.name] && (
              <p className="mt-1 text-sm text-red-600">
                {errors[field.name].message}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormStep;