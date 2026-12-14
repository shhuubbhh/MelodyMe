import React from 'react';
import { Check } from 'lucide-react';

export function FormProgress({ steps = [], currentStep = 1, onStepClick }) {
  const progressPercent = Math.round(((currentStep - 1) / Math.max(1, steps.length - 1)) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
        <span className="text-violet-700">
          Step {currentStep} of {steps.length}
        </span>
        <span>{steps[currentStep - 1]?.title}</span>
      </div>

      {/* Linear progress bar */}
      <div className="h-2 w-full rounded-full bg-violet-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 transition-all duration-300"
          style={{ width: `${Math.max(8, progressPercent)}%` }}
        />
      </div>

      {/* Step pills on desktop/tablet */}
      <div className="hidden sm:grid grid-cols-6 gap-2 pt-1">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isCurrent = stepNumber === currentStep;
          const clickable = Boolean(onStepClick && stepNumber <= currentStep);

          return (
            <button
              key={step.id}
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick(stepNumber)}
              className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-all border ${
                isCurrent
                  ? 'bg-violet-50 border-violet-300 text-violet-900 font-semibold shadow-xs'
                  : isCompleted
                    ? 'bg-white border-violet-100 text-slate-700 hover:border-violet-300 cursor-pointer'
                    : 'bg-slate-50/70 border-slate-100 text-slate-400 cursor-default'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                  isCompleted
                    ? 'bg-violet-600 text-white'
                    : isCurrent
                      ? 'bg-gradient-to-r from-violet-600 to-pink-500 text-white'
                      : 'bg-slate-200 text-slate-500'
                }`}
              >
                {isCompleted ? <Check className="w-3 h-3" /> : stepNumber}
              </span>
              <span className="truncate">{step.shortTitle}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

