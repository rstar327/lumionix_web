"use client";

import { useState, useEffect } from "react";
import { useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from "@stripe/react-stripe-js";
import { toast } from "react-hot-toast";
import { countries, getStatesForCountry, getCountryByCode } from "@/lib/countries-data";
import { validateFormData, sanitizeFormData, formatPhoneNumber, getFieldPlaceholder, getAriaLabel, getAriaDescribedBy } from "@/lib/form-validation";
import Image from "next/image";

const ManualPaymentForm = ({ cart, shippingCost, onSuccess, onError, onShippingAddressChange }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
    country: "",
  });
  
  // Credit card form data
  const [cardData, setCardData] = useState({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
  });
  
  // Billing address form data
  const [billingData, setBillingData] = useState({
    firstName: "",
    lastName: "",
    company: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    postalCode: "",
    phone: "",
    country: "",
  });
  
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedBillingCountry, setSelectedBillingCountry] = useState(null);
  const [showNewsletter, setShowNewsletter] = useState(true);
  const [useShippingAsBilling, setUseShippingAsBilling] = useState(true);
  const [errors, setErrors] = useState({});
  const [cardErrors, setCardErrors] = useState({});
  const [billingErrors, setBillingErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [cardTouched, setCardTouched] = useState({});
  const [billingTouched, setBillingTouched] = useState({});

  // Calculate total amount
  const getTotalAmount = () => {
    if (!cart) return 0;
    const subtotal = cart.total || 0;
    const discount = cart.discount_total || 0;
    return Math.max(0, subtotal - discount + shippingCost);
  };

  // Remove automatic PaymentIntent creation - will be created on form submission
  // useEffect(() => {
  //   if (!cart || cart.items.length === 0) return;
  //   const createPaymentIntent = async () => { ... };
  //   createPaymentIntent();
  // }, [cart, shippingCost]);

  // Auto-detect user's country
  useEffect(() => {
    const detectCountry = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        const countryCode = data.country_code;
        const country = countries.find(c => c.code === countryCode);
        
        if (country) {
          setSelectedCountry(country);
          setFormData(prev => ({ ...prev, country: country.code }));
          // Also set billing country if using shipping as billing
          if (useShippingAsBilling) {
            setSelectedBillingCountry(country);
            setBillingData(prev => ({ ...prev, country: country.code }));
          }
        } else {
          // Default to US if detection fails
          const defaultCountry = countries.find(c => c.code === "US");
          setSelectedCountry(defaultCountry);
          setFormData(prev => ({ ...prev, country: "US" }));
          if (useShippingAsBilling) {
            setSelectedBillingCountry(defaultCountry);
            setBillingData(prev => ({ ...prev, country: "US" }));
          }
        }
      } catch (error) {
        console.log("Could not detect country, defaulting to US");
        const defaultCountry = countries.find(c => c.code === "US");
        setSelectedCountry(defaultCountry);
        setFormData(prev => ({ ...prev, country: "US" }));
        if (useShippingAsBilling) {
          setSelectedBillingCountry(defaultCountry);
          setBillingData(prev => ({ ...prev, country: "US" }));
        }
      }
    };

    detectCountry();
  }, [useShippingAsBilling]);

  // Handle shipping address changes and sync to billing if needed
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Sync to billing address if checkbox is checked
    if (useShippingAsBilling) {
      setBillingData(prev => ({ ...prev, [field]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Notify parent component when shipping address changes
  useEffect(() => {
    if (onShippingAddressChange && formData.country) {
      console.log(`[ManualPaymentForm] Shipping address changed:`, {
        country: formData.country,
        firstName: formData.firstName,
        lastName: formData.lastName,
        company: formData.company,
        address: formData.address,
        apartment: formData.apartment,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        phone: formData.phone,
      });
      onShippingAddressChange({
        country: formData.country,
        firstName: formData.firstName,
        lastName: formData.lastName,
        company: formData.company,
        address: formData.address,
        apartment: formData.apartment,
        city: formData.city,
        state: formData.state,
        postalCode: formData.postalCode,
        phone: formData.phone,
      });
    }
  }, [formData, onShippingAddressChange]);

  // Handle credit card input changes
  const handleCardInputChange = (field, value) => {
    setCardData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (cardErrors[field]) {
      setCardErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Handle billing address input changes
  const handleBillingInputChange = (field, value) => {
    setBillingData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (billingErrors[field]) {
      setBillingErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  // Handle billing country change
  const handleBillingCountryChange = (countryCode) => {
    const country = getCountryByCode(countryCode);
    setSelectedBillingCountry(country);
    setBillingData(prev => ({ ...prev, country: countryCode, state: "" }));
    
    if (billingErrors.country) {
      setBillingErrors(prev => ({ ...prev, country: "" }));
    }
  };

  // Handle use shipping as billing checkbox
  const handleUseShippingAsBilling = (checked) => {
    setUseShippingAsBilling(checked);
    if (checked) {
      // Copy shipping data to billing
      setBillingData(formData);
      setSelectedBillingCountry(selectedCountry);
      // Clear billing errors
      setBillingErrors({});
    }
  };

  const handleCountryChange = (countryCode) => {
    const country = getCountryByCode(countryCode);
    setSelectedCountry(country);
    setFormData(prev => ({ ...prev, country: countryCode, state: "" }));
    
    // Sync to billing if checkbox is checked
    if (useShippingAsBilling) {
      setSelectedBillingCountry(country);
      setBillingData(prev => ({ ...prev, country: countryCode, state: "" }));
    }
    
    if (errors.country) {
      setErrors(prev => ({ ...prev, country: "" }));
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    // Validate field
    const validationErrors = validateFormData({ [field]: formData[field] }, [field]);
    if (validationErrors[field]) {
      setErrors(prev => ({ ...prev, [field]: validationErrors[field] }));
    }
  };

  // Handle credit card field blur
  const handleCardBlur = (field) => {
    setCardTouched(prev => ({ ...prev, [field]: true }));
    
    // Validate card field
    const validationErrors = validateCardData({ [field]: cardData[field] }, [field]);
    if (validationErrors[field]) {
      setCardErrors(prev => ({ ...prev, [field]: validationErrors[field] }));
    }
  };

  // Handle billing field blur
  const handleBillingBlur = (field) => {
    setBillingTouched(prev => ({ ...prev, [field]: true }));
    
    // Validate billing field
    const validationErrors = validateFormData({ [field]: billingData[field] }, [field]);
    if (validationErrors[field]) {
      setBillingErrors(prev => ({ ...prev, [field]: validationErrors[field] }));
    }
  };

  // Validate credit card data
  // const validateCardData = (data, fields = null) => {
  //   const errors = {};
  //   const fieldsToValidate = fields || Object.keys(data);
    
  //   fieldsToValidate.forEach(field => {
  //     const value = data[field];
      
  //     switch (field) {
  //       case 'cardholderName':
  //         if (!value.trim()) {
  //           errors[field] = 'Cardholder name is required';
  //         }
  //         break;
  //       case 'cardNumber':
  //         if (!value.trim()) {
  //           errors[field] = 'Card number is required';
  //         } else if (!/^\d{4}\s\d{4}\s\d{4}\s\d{4}$/.test(value.replace(/\s/g, ''))) {
  //           errors[field] = 'Please enter a valid card number';
  //         }
  //         break;
  //       case 'expiryDate':
  //         if (!value.trim()) {
  //           errors[field] = 'Expiry date is required';
  //         } else if (!/^\d{2}\/\d{2}$/.test(value)) {
  //           errors[field] = 'Please enter expiry date in MM/YY format';
  //         }
  //         break;
  //       case 'cvc':
  //         if (!value.trim()) {
  //           errors[field] = 'CVC is required';
  //         } else if (!/^\d{3,4}$/.test(value)) {
  //           errors[field] = 'Please enter a valid CVC';
  //         }
  //         break;
  //     }
  //   });
    
  //   return errors;
  // };

  // Validate credit card data
const validateCardData = (data, fields = null) => {
  const errors = {};
  const fieldsToValidate = fields || Object.keys(data);
  
  fieldsToValidate.forEach(field => {
    const value = data[field];
    
    switch (field) {
      case 'cardholderName':
        if (!value.trim()) {
          errors[field] = 'Cardholder name is required';
        }
        break;
      case 'cardNumber':
        if (!value.trim()) {
          errors[field] = 'Card number is required';
        } else {
          // Remove spaces and check if it's a valid length
          const cleanNumber = value.replace(/\s/g, '');
          if (cleanNumber.length < 13 || cleanNumber.length > 19) {
            errors[field] = 'Please enter a valid card number';
          } else if (!/^\d+$/.test(cleanNumber)) {
            errors[field] = 'Card number should only contain digits';
          }
        }
        break;
      case 'expiryDate':
        if (!value.trim()) {
          errors[field] = 'Expiry date is required';
        } else if (!/^\d{2}\/\d{2}$/.test(value)) {
          errors[field] = 'Please enter expiry date in MM/YY format';
        } else {
          // Check if expiry date is in the future
          const [month, year] = value.split('/');
          const currentDate = new Date();
          const currentYear = currentDate.getFullYear() % 100; // Get last 2 digits
          const currentMonth = currentDate.getMonth() + 1; // getMonth() returns 0-11
          
          if (parseInt(year) < currentYear || 
              (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
            errors[field] = 'Card has expired';
          }
        }
        break;
      case 'cvc':
        if (!value.trim()) {
          errors[field] = 'CVC is required';
        } else if (!/^\d{3,4}$/.test(value)) {
          errors[field] = 'Please enter a valid CVC (3-4 digits)';
        }
        break;
    }
  });
  
  return errors;
};

const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!stripe || !elements) {
    toast.error("Payment system is not ready. Please try again.");
    return;
  }

  // Validate shipping form
  const shippingValidation = validateFormData(formData);
  if (!shippingValidation.isValid) {
    setErrors(shippingValidation.errors);
    setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    toast.error("Please fix the errors in the shipping form");
    return;
  }

  // Validate cardholder name
  if (!cardData.cardholderName.trim()) {
    setCardErrors({ cardholderName: 'Cardholder name is required' });
    setCardTouched({ cardholderName: true });
    toast.error("Please enter the cardholder name");
    return;
  }

  // Validate billing form if not using shipping as billing
  if (!useShippingAsBilling) {
    const billingValidation = validateFormData(billingData);
    if (!billingValidation.isValid) {
      setBillingErrors(billingValidation.errors);
      setBillingTouched(Object.keys(billingData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
      toast.error("Please fix the errors in the billing form");
      return;
    }
  }

  setLoading(true);

  try {
    // Create PaymentIntent only when user submits the form
    console.log("🔄 Creating PaymentIntent for manual payment form...");
    const totalAmount = getTotalAmount();
    console.log("💰 Total amount for PaymentIntent:", totalAmount);
    
    // Check if we have the required environment variables
    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      throw new Error("Stripe is not properly configured. Please contact support.");
    }
    
    const response = await fetch("/api/create-payment-intent", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        amount: Math.round(totalAmount * 100), // Convert to cents
        currency: "usd",
        cart,
        shippingCost,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: "Unknown error" }));
      console.error("❌ PaymentIntent creation failed:", errorData);
      throw new Error(errorData.error || `Failed to create payment intent: ${response.status} ${response.statusText}`);
    }

    const responseData = await response.json();
    const { clientSecret: secret } = responseData;
    console.log("✅ PaymentIntent created successfully for manual form");

    // Sanitize form data
    const sanitizedData = sanitizeFormData(formData);
    const sanitizedBillingData = useShippingAsBilling ? sanitizedData : sanitizeFormData(billingData);
    
    // Format phone numbers
    const formattedPhone = formatPhoneNumber(sanitizedData.phone, sanitizedData.country);
    const formattedBillingPhone = useShippingAsBilling ? formattedPhone : formatPhoneNumber(sanitizedBillingData.phone, sanitizedBillingData.country);

    // Get the card element
    const cardElement = elements.getElement(CardNumberElement);
    if (!cardElement) {
      throw new Error("Card element not found");
    }

    // Confirm the card payment
    const { error } = await stripe.confirmCardPayment(secret, {
      payment_method: {
        card: cardElement,
        billing_details: {
          name: cardData.cardholderName,
          email: sanitizedData.email,
          phone: formattedBillingPhone,
          address: {
            line1: sanitizedBillingData.address,
            line2: sanitizedBillingData.apartment || undefined,
            city: sanitizedBillingData.city,
            state: sanitizedBillingData.state || undefined,
            postal_code: sanitizedBillingData.postalCode,
            country: sanitizedBillingData.country,
          },
        },
      },
    });

    if (error) {
      toast.error(error.message);
      onError?.(error);
    } else {
      // Extract payment intent ID from client secret
      const paymentIntentId = secret.split('_secret_')[0];
      
      // Create order in database
      let orderCreated = false;
      try {
        console.log('🔄 Creating order in database...');
        console.log('📦 Order data:', {
          cart: cart,
          total_amount: getTotalAmount(),
          shipping_address: sanitizedData,
          billing_address: sanitizedBillingData,
          customer_email: sanitizedData.email,
          stripe_payment_intent: paymentIntentId,
        });

        const orderResponse = await fetch('/api/create-order', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            cart: cart,
            total_amount: getTotalAmount(),
            shipping_address: sanitizedData,
            billing_address: sanitizedBillingData,
            customer_email: sanitizedData.email,
            customer_name: `${sanitizedData.firstName} ${sanitizedData.lastName}`.trim(),
            customer_phone: sanitizedData.phone,
            stripe_payment_intent: paymentIntentId,
            status: 'processing',
            payment_status: 'paid',
            // user_id will be null for guest users (handled by API)
          }),
        });

        if (!orderResponse.ok) {
          const errorText = await orderResponse.text();
          console.error('❌ Failed to create order:', errorText);
          throw new Error(`Order creation failed: ${errorText}`);
        } else {
          try {
          const orderData = await orderResponse.json();
          console.log('✅ Order created successfully:', orderData);
          orderCreated = true;
          } catch (jsonError) {
            console.error('❌ Failed to parse order response:', jsonError);
            // Still consider it successful if we got a 200 response
            orderCreated = true;
          }
        }
      } catch (orderError) {
        console.error('❌ Order creation error:', orderError);
        toast.error('Payment successful but order creation failed. Please contact support.');
        return;
      }

      toast.success("Payment successful! Redirecting to success page...");
      
      // Wait a bit longer to ensure order is committed to database
      setTimeout(() => {
        // Clear cart from localStorage
        if (typeof window !== 'undefined') {
          localStorage.removeItem('cart');
        }
        console.log('🔄 Redirecting to success page with payment intent:', paymentIntentId);
        // Generate short reference ID from payment intent
        const shortRef = paymentIntentId.substring(3, 11).toUpperCase();
        window.location.href = `/checkout/success?o_id=${shortRef}`;
      }, 2000); // Increased delay to 2 seconds
    }
  } catch (error) {
    console.error("Payment error:", error);
    toast.error("Payment failed. Please try again.");
    onError?.(error);
  } finally {
    setLoading(false);
  }
};

  // Get states for selected country
  const getStates = () => {
    return selectedCountry ? getStatesForCountry(selectedCountry.code) : [];
  };

  // Get states for selected billing country
  const getBillingStates = () => {
    return selectedBillingCountry ? getStatesForCountry(selectedBillingCountry.code) : [];
  };

  const hasError = (field) => touched[field] && errors[field];
  const hasCardError = (field) => cardTouched[field] && cardErrors[field];
  const hasBillingError = (field) => billingTouched[field] && billingErrors[field];

  const getFieldClassName = (field) => {
    const baseClasses = "w-full p-3 rounded bg-[#1A1A1A] border text-white text-sm focus:outline-none focus:ring-0 transition-colors";
    const errorClasses = hasError(field) ? "border-red-500" : "border-gray-600 focus:border-[#3498DB]";
    return `${baseClasses} ${errorClasses}`;
  };

  const getCardFieldClassName = (field) => {
    const baseClasses = "w-full p-3 rounded bg-[#1A1A1A] border text-white text-sm focus:outline-none focus:ring-0 transition-colors";
    const errorClasses = hasCardError(field) ? "border-red-500" : "border-gray-600 focus:border-[#3498DB]";
    return `${baseClasses} ${errorClasses}`;
  };

  const getBillingFieldClassName = (field) => {
    const baseClasses = "w-full p-3 rounded bg-[#1A1A1A] border text-white text-sm focus:outline-none focus:ring-0 transition-colors";
    const errorClasses = hasBillingError(field) ? "border-red-500" : "border-gray-600 focus:border-[#3498DB]";
    return `${baseClasses} ${errorClasses}`;
  };

  // Format card number with spaces
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  // Format expiry date
  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  // Handle card number input
  const handleCardNumberChange = (e) => {
    const formatted = formatCardNumber(e.target.value);
    handleCardInputChange('cardNumber', formatted);
  };

  // Handle expiry date input
  const handleExpiryDateChange = (e) => {
    const formatted = formatExpiryDate(e.target.value);
    handleCardInputChange('expiryDate', formatted);
  };

  return (
    <div className="mt-[-12px]">
      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        {/* Contact Section */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Contact</h2>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">
                {getAriaLabel("email")}
              </label>
              <input
                id="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                className={getFieldClassName("email")}
                aria-describedby={getAriaDescribedBy("email")}
                aria-invalid={hasError("email")}
                required
              />
              {hasError("email") && (
                <p className="mt-1 text-sm text-red-500" role="alert">
                  {errors.email}
                </p>
              )}
            </div>
            <div className="flex items-center">
              
              <input
                type="checkbox"
                id="newsletter"
                className="mr-2 w-4 h-4 text-[#3498DB] bg-[#1A1A1A] border-gray-600 rounded focus:ring-[#3498DB] focus:ring-2 cursor-pointer checked:bg-[#3498DB] checked:border-[#3498DB] [&:checked]:bg-[#3498DB] [&:checked]:border-[#3498DB]"
                style={{
                  accentColor: '#3498DB',
                  '--tw-ring-color': '#3498DB'
                }}
              />
              <label
                htmlFor="newsletter"
                className="text-sm text-white cursor-pointer"
              >
                Email me with news and offers
              </label>

            </div>
            <div id="newsletter-help" className="sr-only">
              Check this box to receive promotional emails and updates
            </div>
          </div>
        </div>

        {/* Delivery Section */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Delivery</h2>
          <div className="space-y-4">
            {/* Country/Region */}
            <div className="relative">
              <label htmlFor="country" className="block text-sm text-gray-300 mb-2">
                {getAriaLabel("country")}
              </label>
              <select
                id="country"
                value={formData.country}
                onChange={(e) => handleCountryChange(e.target.value)}
                onBlur={() => handleBlur("country")}
                className={`${getFieldClassName("country")} appearance-none cursor-pointer pr-10`}
                aria-describedby={getAriaDescribedBy("country")}
                aria-invalid={hasError("country")}
                required
              >
                <option value="">Select a country</option>
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
              {hasError("country") && (
                <p className="mt-1 text-sm text-red-500" role="alert">
                  {errors.country}
                </p>
              )}
            </div>

            {/* First Name and Last Name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="sr-only">
                  {getAriaLabel("firstName")}
                </label>
                <input
                  id="firstName"
                  type="text"
                  placeholder="First name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  onBlur={() => handleBlur("firstName")}
                  className={getFieldClassName("firstName")}
                  aria-invalid={hasError("firstName")}
                  required
                />
                {hasError("firstName") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="lastName" className="sr-only">
                  {getAriaLabel("lastName")}
                </label>
                <input
                  id="lastName"
                  type="text"
                  placeholder="Last name"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  onBlur={() => handleBlur("lastName")}
                  className={getFieldClassName("lastName")}
                  aria-invalid={hasError("lastName")}
                  required
                />
                {hasError("lastName") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className="sr-only">
                {getAriaLabel("company")}
              </label>
              <input
                id="company"
                type="text"
                placeholder="Company (optional)"
                value={formData.company}
                onChange={(e) => handleInputChange("company", e.target.value)}
                onBlur={() => handleBlur("company")}
                className={getFieldClassName("company")}
                aria-invalid={hasError("company")}
              />
              {hasError("company") && (
                <p className="mt-1 text-sm text-red-500" role="alert">
                  {errors.company}
                </p>
              )}
            </div>

            {/* Address */}
            <div>
              <label htmlFor="address" className="sr-only">
                {getAriaLabel("address")}
              </label>
              <input
                id="address"
                type="text"
                placeholder="Address"
                value={formData.address}
                onChange={(e) => handleInputChange("address", e.target.value)}
                onBlur={() => handleBlur("address")}
                className={getFieldClassName("address")}
                aria-invalid={hasError("address")}
                required
              />
              {hasError("address") && (
                <p className="mt-1 text-sm text-red-500" role="alert">
                  {errors.address}
                </p>
              )}
            </div>

            {/* Apartment */}
            <div>
              <label htmlFor="apartment" className="sr-only">
                {getAriaLabel("apartment")}{/* Credit Card Form */}

              </label>
              <input
                id="apartment"
                type="text"
                placeholder="Apartment, suite, etc. (optional)"
                value={formData.apartment}
                onChange={(e) => handleInputChange("apartment", e.target.value)}
                onBlur={() => handleBlur("apartment")}
                className={getFieldClassName("apartment")}
                aria-invalid={hasError("apartment")}
              />
              {hasError("apartment") && (
                <p className="mt-1 text-sm text-red-500" role="alert">
                  {errors.apartment}
                </p>
              )}
            </div>

            {/* City, State, Postal Code */}
            <div className={`grid gap-4 ${selectedCountry?.hasStates ? 'grid-cols-3' : 'grid-cols-2'}`}>
              <div>
                <label htmlFor="city" className="sr-only">
                  {getAriaLabel("city")}
                </label>
                <input
                  id="city"
                  type="text"
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                  onBlur={() => handleBlur("city")}
                  className={getFieldClassName("city")}
                  aria-invalid={hasError("city")}
                  required
                />
                {hasError("city") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>
              {selectedCountry?.hasStates && (
                <div className="relative">
                  <label htmlFor="state" className="sr-only">
                    {getAriaLabel("state")}
                  </label>
                  <select
                    id="state"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    onBlur={() => handleBlur("state")}
                    className={`${getFieldClassName("state")} appearance-none cursor-pointer pr-10`}
                    aria-invalid={hasError("state")}
                    required
                  >
                    <option value="">State</option>
                    {getStates().map((state) => (
                      <option key={state.code} value={state.code}>
                        {state.name}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {hasError("state") && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {errors.state}
                    </p>
                  )}
                </div>
              )}
              <div>
                <label htmlFor="postalCode" className="sr-only">
                  {getAriaLabel("postalCode", formData.country)}
                </label>
                <input
                  id="postalCode"
                  type="text"
                  placeholder={getFieldPlaceholder("postalCode", formData.country)}
                  value={formData.postalCode}
                  onChange={(e) => handleInputChange("postalCode", e.target.value)}
                  onBlur={() => handleBlur("postalCode")}
                  className={getFieldClassName("postalCode")}
                  aria-invalid={hasError("postalCode")}
                  required
                />
                {hasError("postalCode") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {errors.postalCode}
                  </p>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="relative">
              <label htmlFor="phone" className="sr-only">
                {getAriaLabel("phone")}
              </label>
              <input
                id="phone"
                type="tel"
                placeholder={getFieldPlaceholder("phone", formData.country)}
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                onBlur={() => handleBlur("phone")}
                className={`${getFieldClassName("phone")} pr-10`}
                aria-describedby={getAriaDescribedBy("phone")}
                aria-invalid={hasError("phone")}
                required
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div 
                  className="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center cursor-help"
                  role="button"
                  tabIndex={0}
                  aria-label="Phone number help"
                  id={getAriaDescribedBy("phone")}
                >
                  <span className="text-xs text-white font-bold">?</span>
                </div>
              </div>
              {hasError("phone") && (
                <p className="mt-1 text-sm text-red-500" role="alert">
                  {errors.phone}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Shipping Method Section */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Shipping Method</h3>
          <div className="border border-[#3498DB] rounded-lg bg-[#1A1A1A] p-4">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="text-white font-medium text-base">Standard Shipping</div>
                <div className="text-gray-400 text-sm mt-1">5-7 business days</div>
              </div>
              <div className="text-white font-medium text-base">${shippingCost.toFixed(2)}</div>
            </div>
          </div>
        </div>

        {/* Payment Section */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Payment</h3>
          
          {/* Credit Card Option with Logos */}
          <div className="flex justify-between items-center space-x-2 mb-4">
            <div className="flex justify-normal items-center gap-x-1">
            <input
              type="radio"
              id="creditCard"
              name="paymentMethod"
              value="creditCard"
              checked={true}
              readOnly
              className="w-4 h-4 text-[#3498DB] bg-[#1A1A1A] border-gray-600 focus:ring-[#3498DB] focus:ring-2 cursor-pointer [&:checked]:bg-[#3498DB] [&:checked]:border-[#3498DB]"
              style={{
                accentColor: '#3498DB',
                '--tw-ring-color': '#3498DB'
              }}
            />
            <label htmlFor="creditCard" className="text-white">Credit card</label>
            </div>
            <div className="flex items-center space-x-2 ml-4">
              <Image
                src="/assets/payment/visa.svg"
                alt="Visa"
                width={32}
                height={20}
                unoptimized
              />
              <Image
                src="/assets/payment/mastercard.svg"
                alt="Mastercard"
                width={32}
                height={20}
                unoptimized
              />
              <Image
                src="/assets/payment/maestro.ByfUQi1c.svg"
                alt="Maestro"
                width={32}
                height={20}
                unoptimized
              />
              <Image
                src="/assets/payment/amex.Csr7hRoy.svg"
                alt="American Express"
                width={32}
                height={20}
                unoptimized
              />
              <Image
                src="/assets/payment/unionpay.8M-Boq_z.svg"
                alt="Union Pay"
                width={32}
                height={20}
                className="hidden md:block"
                unoptimized
              />
            </div>
          </div>

          {/* Credit Card Form */}
<div className="space-y-4">
  {/* Cardholder Name */}
  <div>
    <label htmlFor="cardholderName" className="sr-only">Name on card</label>
    <input
      id="cardholderName"
      type="text"
      placeholder="Name on card"
      value={cardData.cardholderName}
      onChange={(e) => handleCardInputChange("cardholderName", e.target.value)}
      onBlur={() => handleCardBlur("cardholderName")}
      className={getCardFieldClassName("cardholderName")}
      aria-invalid={hasCardError("cardholderName")}
      required
    />
    {hasCardError("cardholderName") && (
      <p className="mt-1 text-sm text-red-500" role="alert">
        {cardErrors.cardholderName}
      </p>
    )}
  </div>

  {/* Card Number */}
  <div>
    <label className="block text-sm text-gray-300 mb-2">Card number</label>
          <div className="px-4 py-3 bg-[#1A1A1A] border border-gray-600 rounded-lg focus-within:border-[#3498DB] transition-colors">
        <CardNumberElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#ffffff',
                '::placeholder': {
                  color: '#9ca3af',
                },
              },
            },
          }}
        />
      </div>
  </div>

  {/* Expiry Date and CVC */}
  <div className="grid grid-cols-2 gap-4">
    <div>
      <label className="block text-sm text-gray-300 mb-2">Expiration date</label>
      <div className="px-4 py-3 bg-[#1A1A1A] border border-gray-600 rounded-lg focus-within:border-[#3498DB] transition-colors">
        <CardExpiryElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#ffffff',
                '::placeholder': {
                  color: '#9ca3af',
                },
              },
            },
          }}
        />
      </div>
    </div>
    <div className="relative">
      <label className="block text-sm text-gray-300 mb-2">CVC</label>
      <div className="px-4 py-3 bg-[#1A1A1A] border border-gray-600 rounded-lg focus-within:border-[#3498DB] transition-colors">
        <CardCvcElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#ffffff',
                '::placeholder': {
                  color: '#9ca3af',
                },
              },
            },
          }}
        />
      </div>
      <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
        <div 
          className="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center cursor-help"
          role="button"
          tabIndex={0}
          aria-label="CVC help"
        >
          <span className="text-xs text-white font-bold">i</span>
        </div>
      </div>
    </div>
  </div>

  {/* Use Shipping Address as Billing Checkbox */}
  <div className="flex items-center cursor-pointer">
    <input
      type="checkbox"
      id="useShippingAsBilling"
      checked={useShippingAsBilling}
      onChange={(e) => handleUseShippingAsBilling(e.target.checked)}
      className="w-4 h-4 text-[#3498DB] bg-[#1A1A1A] border-gray-600 rounded focus:ring-[#3498DB] focus:ring-2 cursor-pointer checked:bg-[#3498DB] checked:border-[#3498DB] [&:checked]:bg-[#3498DB] [&:checked]:border-[#3498DB]"
      style={{
        accentColor: '#3498DB',
        '--tw-ring-color': '#3498DB'
      }}
    />
    <label htmlFor="useShippingAsBilling" className="ml-2 text-sm text-gray-300 cursor-pointer">
      Use shipping address as billing address
    </label>
  </div>
</div>
        </div>

        {/* Billing Address Section - Only show if not using shipping as billing */}
        {!useShippingAsBilling && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white mb-4">Billing address</h3>
            <div className="space-y-4">
              {/* Country/Region */}
              <div className="relative">
                <label htmlFor="billingCountry" className="block text-sm text-gray-300 mb-2">
                  Country
                </label>
                <select
                  id="billingCountry"
                  value={billingData.country}
                  onChange={(e) => handleBillingCountryChange(e.target.value)}
                  onBlur={() => handleBillingBlur("country")}
                  className={`${getBillingFieldClassName("country")} appearance-none cursor-pointer pr-10`}
                  aria-invalid={hasBillingError("country")}
                  required
                >
                  <option value="">Select a country</option>
                  {countries.map((country) => (
                    <option key={country.code} value={country.code}>
                      {country.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-3 mt-2 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {hasBillingError("country") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {billingErrors.country}
                  </p>
                )}
              </div>

              {/* First Name and Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="billingFirstName" className="sr-only">First name</label>
                  <input
                    id="billingFirstName"
                    type="text"
                    placeholder="First name"
                    value={billingData.firstName}
                    onChange={(e) => handleBillingInputChange("firstName", e.target.value)}
                    onBlur={() => handleBillingBlur("firstName")}
                    className={getBillingFieldClassName("firstName")}
                    aria-invalid={hasBillingError("firstName")}
                    required
                  />
                  {hasBillingError("firstName") && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {billingErrors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="billingLastName" className="sr-only">Last name</label>
                  <input
                    id="billingLastName"
                    type="text"
                    placeholder="Last name"
                    value={billingData.lastName}
                    onChange={(e) => handleBillingInputChange("lastName", e.target.value)}
                    onBlur={() => handleBillingBlur("lastName")}
                    className={getBillingFieldClassName("lastName")}
                    aria-invalid={hasBillingError("lastName")}
                    required
                  />
                  {hasBillingError("lastName") && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {billingErrors.lastName}
                    </p>
                  )}
                </div>
              </div>

              {/* Company */}
              <div>
                <label htmlFor="billingCompany" className="sr-only">Company</label>
                <input
                  id="billingCompany"
                  type="text"
                  placeholder="Company (optional)"
                  value={billingData.company}
                  onChange={(e) => handleBillingInputChange("company", e.target.value)}
                  onBlur={() => handleBillingBlur("company")}
                  className={getBillingFieldClassName("company")}
                  aria-invalid={hasBillingError("company")}
                />
                {hasBillingError("company") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {billingErrors.company}
                  </p>
                )}
              </div>

              {/* Address */}
              <div>
                <label htmlFor="billingAddress" className="sr-only">Address</label>
                <input
                  id="billingAddress"
                  type="text"
                  placeholder="Address"
                  value={billingData.address}
                  onChange={(e) => handleBillingInputChange("address", e.target.value)}
                  onBlur={() => handleBillingBlur("address")}
                  className={getBillingFieldClassName("address")}
                  aria-invalid={hasBillingError("address")}
                  required
                />
                {hasBillingError("address") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {billingErrors.address}
                  </p>
                )}
              </div>

              {/* Apartment */}
              <div>
                <label htmlFor="billingApartment" className="sr-only">Apartment</label>
                <input
                  id="billingApartment"
                  type="text"
                  placeholder="Apartment, suite, etc. (optional)"
                  value={billingData.apartment}
                  onChange={(e) => handleBillingInputChange("apartment", e.target.value)}
                  onBlur={() => handleBillingBlur("apartment")}
                  className={getBillingFieldClassName("apartment")}
                  aria-invalid={hasBillingError("apartment")}
                />
                {hasBillingError("apartment") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {billingErrors.apartment}
                  </p>
                )}
              </div>

              {/* City, State, Postal Code */}
              <div className={`grid gap-4 ${selectedBillingCountry?.hasStates ? 'grid-cols-3' : 'grid-cols-2'}`}>
                <div>
                  <label htmlFor="billingCity" className="sr-only">City</label>
                  <input
                    id="billingCity"
                    type="text"
                    placeholder="City"
                    value={billingData.city}
                    onChange={(e) => handleBillingInputChange("city", e.target.value)}
                    onBlur={() => handleBillingBlur("city")}
                    className={getBillingFieldClassName("city")}
                    aria-invalid={hasBillingError("city")}
                    required
                  />
                  {hasBillingError("city") && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {billingErrors.city}
                    </p>
                  )}
                </div>
                {selectedBillingCountry?.hasStates && (
                  <div className="relative">
                    <label htmlFor="billingState" className="sr-only">State</label>
                    <select
                      id="billingState"
                      value={billingData.state}
                      onChange={(e) => handleBillingInputChange("state", e.target.value)}
                      onBlur={() => handleBillingBlur("state")}
                      className={`${getBillingFieldClassName("state")} appearance-none cursor-pointer pr-10`}
                      aria-invalid={hasBillingError("state")}
                      required
                    >
                      <option value="">State</option>
                      {getBillingStates().map((state) => (
                        <option key={state.code} value={state.code}>
                          {state.name}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    {hasBillingError("state") && (
                      <p className="mt-1 text-sm text-red-500" role="alert">
                        {billingErrors.state}
                      </p>
                    )}
                  </div>
                )}
                <div>
                  <label htmlFor="billingPostalCode" className="sr-only">Postal code</label>
                  <input
                    id="billingPostalCode"
                    type="text"
                    placeholder={getFieldPlaceholder("postalCode", billingData.country)}
                    value={billingData.postalCode}
                    onChange={(e) => handleBillingInputChange("postalCode", e.target.value)}
                    onBlur={() => handleBillingBlur("postalCode")}
                    className={getBillingFieldClassName("postalCode")}
                    aria-invalid={hasBillingError("postalCode")}
                    required
                  />
                  {hasBillingError("postalCode") && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {billingErrors.postalCode}
                    </p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="relative">
                <label htmlFor="billingPhone" className="sr-only">Phone</label>
                <input
                  id="billingPhone"
                  type="tel"
                  placeholder={getFieldPlaceholder("phone", billingData.country)}
                  value={billingData.phone}
                  onChange={(e) => handleBillingInputChange("phone", e.target.value)}
                  onBlur={() => handleBillingBlur("phone")}
                  className={`${getBillingFieldClassName("phone")} pr-10`}
                  aria-invalid={hasBillingError("phone")}
                  required
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div 
                    className="w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center cursor-help"
                    role="button"
                    tabIndex={0}
                    aria-label="Phone number help"
                  >
                    <span className="text-xs text-white font-bold">i</span>
                  </div>
                </div>
                {hasBillingError("phone") && (
                  <p className="mt-1 text-sm text-red-500" role="alert">
                    {billingErrors.phone}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={!stripe || loading} 
          className={`w-full p-3 rounded text-white text-sm font-medium transition-colors ${
            !stripe || loading 
              ? 'bg-gray-600 cursor-not-allowed' 
              : 'bg-[#3498DB] hover:bg-[#2980B9] cursor-pointer'
          }`}
        >
          {loading ? "Processing..." : 
           !stripe ? "Loading payment system..." :
           "Pay now"}
        </button>
        
      </form>
    </div>
  );
};

export default ManualPaymentForm; 