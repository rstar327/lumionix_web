"use client";

import { useState } from "react";

const GooglePayHelper = ({ isVisible, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      title: "Step 1: Open Chrome Settings",
      description: "Click the three dots menu → Settings",
      image: "chrome-settings.png"
    },
    {
      title: "Step 2: Find Payment Methods",
      description: "Go to 'Autofill and passwords' → 'Payment methods'",
      image: "payment-methods.png"
    },
    {
      title: "Step 3: Add Payment Method",
      description: "Click 'Add' and enter your card details",
      image: "add-card.png"
    },
    {
      title: "Step 4: Enable Google Pay",
      description: "Make sure 'Use Google Pay' is enabled for the card",
      image: "enable-gpay.png"
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="bg-[#161B22] p-6 rounded-lg shadow-lg max-w-md w-full mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">Enable Google Pay</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-white font-bold">{currentStep + 1}</span>
            </div>
            <h3 className="font-semibold text-white mb-2">
              {steps[currentStep].title}
            </h3>
            <p className="text-gray-400 text-sm">
              {steps[currentStep].description}
            </p>
          </div>

          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-300 mb-2">
              💡 Tip: You can also add cards to your Google account
            </p>
            <a
              href="https://pay.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#3498DB] hover:underline text-sm"
            >
              Visit Google Pay →
            </a>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 text-gray-400 hover:text-white disabled:opacity-50"
            >
              Previous
            </button>
            
            <div className="flex space-x-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === currentStep ? 'bg-[#3498DB]' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
              disabled={currentStep === steps.length - 1}
              className="px-4 py-2 text-gray-400 hover:text-white disabled:opacity-50"
            >
              Next
            </button>
          </div>

          {currentStep === steps.length - 1 && (
            <button
              onClick={onClose}
              className="w-full bg-[#3498DB] text-white py-2 rounded-lg hover:bg-[#2980B9] transition-colors"
            >
              Got it! Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GooglePayHelper; 