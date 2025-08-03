// Form validation helpers
export const validateRequired = (value, fieldName) => {
  if (!value || value === '') {
    return `${fieldName} is required`;
  }
  return null;
};

export const validateEmail = (email) => {
  const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  if (!emailRegex.test(email)) {
    return 'Invalid email format';
  }
  return null;
};

export const validateNumber = (value, min, max, fieldName) => {
  const num = parseFloat(value);
  if (isNaN(num)) {
    return `${fieldName} must be a valid number`;
  }
  if (min !== undefined && num < min) {
    return `${fieldName} must be at least ${min}`;
  }
  if (max !== undefined && num > max) {
    return `${fieldName} must not exceed ${max}`;
  }
  return null;
};

export const validateAge = (age) => {
  return validateNumber(age, 18, 80, 'Age');
};

export const validateIncome = (income) => {
  return validateNumber(income, 1, undefined, 'Income');
};

export const validateLoanAmount = (amount) => {
  return validateNumber(amount, 1, undefined, 'Loan amount');
};

export const validatePincode = (pincode) => {
  const pincodeRegex = /^[0-9]{6}$/;
  if (!pincodeRegex.test(pincode)) {
    return 'Pincode must be 6 digits';
  }
  return null;
};

// Comprehensive form validation
export const validateFormStep = (stepData, formData) => {
  const errors = {};
  
  stepData.fields.forEach(field => {
    const value = formData[field.name];
    
    // Required field validation
    if (field.required) {
      const requiredError = validateRequired(value, field.label);
      if (requiredError) {
        errors[field.name] = requiredError;
        return;
      }
    }
    
    // Skip further validation if field is empty and not required
    if (!value && !field.required) return;
    
    // Type-specific validation
    switch (field.type) {
      case 'email':
        const emailError = validateEmail(value);
        if (emailError) errors[field.name] = emailError;
        break;
        
      case 'number':
        const numberError = validateNumber(value, field.min, field.max, field.label);
        if (numberError) errors[field.name] = numberError;
        break;
        
      case 'text':
        if (field.pattern) {
          const regex = new RegExp(field.pattern);
          if (!regex.test(value)) {
            errors[field.name] = `Invalid ${field.label.toLowerCase()} format`;
          }
        }
        break;
    }
  });
  
  return errors;
};

export default {
  validateRequired,
  validateEmail,
  validateNumber,
  validateAge,
  validateIncome,
  validateLoanAmount,
  validatePincode,
  validateFormStep
};