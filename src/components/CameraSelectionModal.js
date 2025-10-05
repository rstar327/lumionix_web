import { motion } from "framer-motion";
import { useState } from "react";

const CameraSelectionModal = ({
  isOpen,
  onClose,
  onSelect,
  cameraCompatibility,
  selectedBrand,
  selectedModel,
}) => {
  const [currentStep, setCurrentStep] = useState("brand");
  const [tempBrand, setTempBrand] = useState(selectedBrand);
  const brands = Object.keys(cameraCompatibility);
  const models = tempBrand ? Object.keys(cameraCompatibility[tempBrand]) : [];
  console.log(models);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[90vh] overflow-hidden border rounded-2xl bg-black/90 border-white/10 p-6 mx-4"
      >
        {/* Header with Back Button and Close Button */}
        <div className="flex items-center justify-between mb-6">
          {/* Back Button - only show when in model selection */}
          {currentStep === "model" && (
            <button
              onClick={() => setCurrentStep("brand")}
              className="flex items-center justify-center w-8 h-8 transition-colors rounded-full hover:bg-white/10"
            >
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}
          
          {/* Title - centered */}
          <h3 className="text-xl font-semibold text-white flex-1 text-center">
            {currentStep === "brand"
              ? "Select Camera Brand"
              : "Select Camera Model"}
          </h3>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 transition-colors rounded-full hover:bg-white/10"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="space-y-2 overflow-y-auto max-h-[60vh] pr-2 scrollbar-thin scrollbar-thumb-primary/30 scrollbar-track-primary/10 hover:scrollbar-thumb-primary/50 scrollbar-thumb-rounded transition-all duration-300">
          {currentStep === "brand" ? (
            // Brand Selection
            brands.map((brand) => (
              <button
                key={brand}
                onClick={() => {
                  setTempBrand(brand);
                  setCurrentStep("model");
                }}
                className={`w-full px-4 py-3 text-left transition-colors rounded-lg hover:bg-white/10 ${
                  brand === tempBrand
                    ? "bg-primary/10 text-primary border border-primary/50"
                    : "text-gray-300"
                }`}
              >
                {brand}
              </button>
            ))
          ) : (
            // Model Selection
            <div className="space-y-2">
              {models.map((model) => (
                <button
                  key={model}
                  onClick={() => {
                    onSelect(tempBrand, model);
                    onClose();
                  }}
                  className={`w-full px-4 py-3 text-left transition-colors rounded-lg hover:bg-white/10 ${
                    model === selectedModel && tempBrand === selectedBrand
                      ? "bg-primary/10 text-primary border border-primary/50"
                      : "text-gray-300"
                  }`}
                >
                  <div className="flex flex-col">
                    <span>
                      {model}
                    </span>

                    <span className="text-sm text-gray-500">
                      USB Cable:{" "}
                      {cameraCompatibility[tempBrand][model]["USB Cable"]}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CameraSelectionModal;
