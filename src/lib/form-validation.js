// Comprehensive form validation for international payment forms
import { validatePostalCode, validatePhoneNumber, sanitizeInput, getCountryByCode } from './countries-data';

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2 && /^[a-zA-Z\s\-'\.]+$/.test(name);
};

export const validateAddress = (address) => {
  return address && address.trim().length >= 5;
};

export const validateCity = (city) => {
  return city && city.trim().length >= 2;
};

export const validateState = (state, countryCode) => {
  if (!countryCode) return true;
  const country = getCountryByCode(countryCode);
  if (!country?.hasStates) return true;
  return state && state.trim().length > 0;
};

export const validateFormData = (formData) => {
  const errors = {};

  // Email validation
  if (!validateRequired(formData.email)) {
    errors.email = "Email is required";
  } else if (!validateEmail(formData.email)) {
    errors.email = "Please enter a valid email address";
  }

  // Name validation
  if (!validateRequired(formData.firstName)) {
    errors.firstName = "First name is required";
  } else if (!validateName(formData.firstName)) {
    errors.firstName = "Please enter a valid first name";
  }

  if (!validateRequired(formData.lastName)) {
    errors.lastName = "Last name is required";
  } else if (!validateName(formData.lastName)) {
    errors.lastName = "Please enter a valid last name";
  }

  // Country validation
  if (!validateRequired(formData.country)) {
    errors.country = "Please select a country";
  }

  // Address validation
  if (!validateRequired(formData.address)) {
    errors.address = "Address is required";
  } else if (!validateAddress(formData.address)) {
    errors.address = "Please enter a valid address";
  }

  // City validation
  if (!validateRequired(formData.city)) {
    errors.city = "City is required";
  } else if (!validateCity(formData.city)) {
    errors.city = "Please enter a valid city name";
  }

  // State validation
  if (formData.country && getCountryByCode(formData.country)?.hasStates) {
    if (!validateState(formData.state, formData.country)) {
      errors.state = "State is required";
    }
  }

  // Postal code validation
  if (!validateRequired(formData.postalCode)) {
    errors.postalCode = "Postal code is required";
  } else if (!validatePostalCode(formData.postalCode, formData.country)) {
    errors.postalCode = "Please enter a valid postal code";
  }

  // Phone validation
  if (!validateRequired(formData.phone)) {
    errors.phone = "Phone number is required";
  } else if (!validatePhoneNumber(formData.phone, formData.country)) {
    errors.phone = "Please enter a valid phone number";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const sanitizeFormData = (formData) => {
  return {
    email: sanitizeInput(formData.email),
    firstName: sanitizeInput(formData.firstName),
    lastName: sanitizeInput(formData.lastName),
    company: sanitizeInput(formData.company),
    address: sanitizeInput(formData.address),
    apartment: sanitizeInput(formData.apartment),
    city: sanitizeInput(formData.city),
    state: sanitizeInput(formData.state),
    postalCode: sanitizeInput(formData.postalCode),
    phone: sanitizeInput(formData.phone),
    country: formData.country, // Country code doesn't need sanitization
  };
};

// Format phone number with country code
export const formatPhoneNumber = (phoneNumber, countryCode) => {
  const country = getCountryByCode(countryCode);
  if (!country?.phoneCode) return phoneNumber;
  
  // Remove all non-digit characters
  const digitsOnly = phoneNumber.replace(/\D/g, '');
  
  // Add country code if not present
  if (!phoneNumber.startsWith('+') && !phoneNumber.startsWith(country.phoneCode)) {
    return `${country.phoneCode} ${phoneNumber}`;
  }
  
  return phoneNumber;
};

// Get field placeholder based on country
export const getFieldPlaceholder = (fieldName, countryCode) => {
  const placeholders = {
    postalCode: {
      "US": "ZIP code",
      "CA": "Postal code",
      "GB": "Postcode",
      "default": "Postal code"
    },
    phone: {
      "US": "Phone number",
      "CA": "Phone number", 
      "GB": "Phone number",
      "default": "Phone number"
    }
  };
  
  const fieldPlaceholders = placeholders[fieldName];
  if (!fieldPlaceholders) return "";
  
  return fieldPlaceholders[countryCode] || fieldPlaceholders.default;
};

// Accessibility helpers
export const getAriaLabel = (fieldName, countryCode) => {
  const labels = {
    email: "Email address",
    firstName: "First name",
    lastName: "Last name", 
    company: "Company name (optional)",
    address: "Street address",
    apartment: "Apartment, suite, or unit number (optional)",
    city: "City",
    state: "State or province",
    postalCode: getFieldPlaceholder("postalCode", countryCode),
    phone: "Phone number",
    country: "Country or region"
  };
  
  return labels[fieldName] || fieldName;
};

export const getAriaDescribedBy = (fieldName) => {
  const descriptions = {
    email: "email-help",
    phone: "phone-help", 
    postalCode: "postal-code-help",
    country: "country-help"
  };
  
  return descriptions[fieldName];
}; 