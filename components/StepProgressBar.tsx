
import React from 'react';

interface StepProgressBarProps {
  currentStep: number;
  steps: string[];
}

const StepProgressBar: React.FC<StepProgressBarProps> = ({ currentStep, steps }) => {
  const progressPercentage = (currentStep / (steps.length - 1)) * 100;

  return (
    <div>
      <div className="flex justify-between mb-1 text-sm text-slate-600">
        {steps.map((step, index) => (
          <span key={index} className={`font-medium ${index <= currentStep ? 'text-blue-600' : 'text-slate-400'}`}>
            {step}
          </span>
        ))}
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2.5">
        <div 
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${progressPercentage}%` }}>
        </div>
      </div>
    </div>
  );
};

export default StepProgressBar;
