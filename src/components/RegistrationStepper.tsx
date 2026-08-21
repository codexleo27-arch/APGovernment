import React from 'react';
import { Check, Sparkles, FileText, Smartphone } from 'lucide-react';

interface RegistrationStepperProps {
  currentStep: number; // 1: Eligibility Check, 2: Form Submission, 3: App & Receipt
  onStepClick?: (step: number) => void;
}

export const RegistrationStepper: React.FC<RegistrationStepperProps> = ({
  currentStep,
  onStepClick,
}) => {
  const steps = [
    {
      id: 1,
      title: 'Eligibility',
      telugu: 'అర్హత',
      icon: Sparkles,
    },
    {
      id: 2,
      title: 'Enrollment',
      telugu: 'నమోదు',
      icon: FileText,
    },
    {
      id: 3,
      title: 'App & Slip',
      telugu: 'రసీదు & యాప్',
      icon: Smartphone,
    },
  ];

  return (
    <div
      id="registration-flow-stepper"
      className="bg-white/95 backdrop-blur-xs rounded-xl sm:rounded-2xl border border-emerald-900/10 shadow-xs p-2.5 sm:p-4 mb-4 sm:mb-5 animate-fade-in-up"
    >
      <div className="flex items-center justify-between relative px-1 sm:px-2">
        {/* Connecting Progress Line */}
        <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 h-0.5 bg-slate-200 -z-0">
          <div
            className="h-full bg-emerald-600 transition-all duration-500 ease-out"
            style={{
              width: currentStep === 1 ? '0%' : currentStep === 2 ? '50%' : '100%',
            }}
          />
        </div>

        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          const StepIcon = step.icon;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onStepClick?.(step.id)}
              className="flex flex-col items-center text-center relative z-10 focus:outline-none group"
            >
              {/* Step Circle / Badge */}
              <div
                className={`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-bold text-[11px] sm:text-xs transition-all duration-300 shadow-2xs ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : isCurrent
                    ? 'bg-emerald-700 text-white ring-2 sm:ring-4 ring-emerald-100 ring-offset-1 scale-105'
                    : 'bg-white text-slate-500 border border-slate-300'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white stroke-[2.5]" />
                ) : (
                  <StepIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </div>

              {/* Step Label */}
              <div className="text-center mt-1">
                <p
                  className={`text-[10px] sm:text-xs font-bold leading-tight ${
                    isCurrent
                      ? 'text-emerald-900'
                      : isCompleted
                      ? 'text-slate-800'
                      : 'text-slate-500'
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-[9px] sm:text-[10px] text-slate-500 font-medium">
                  {step.telugu}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
