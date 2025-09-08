import { component$, $ } from '@builder.io/qwik';
import type { StepperProps } from '../types';
import { SchedulingStep } from '../types';

export const Stepper = component$<StepperProps>(({ 
  currentStep, 
  completedSteps, 
  onStepClick 
}) => {
  const steps = [
    {
      id: SchedulingStep.SELECT_DATE,
      title: 'Pick Date',
      icon: '📅',
      description: 'Choose your preferred date'
    },
    {
      id: SchedulingStep.SELECT_TIME,
      title: 'Select Time',
      icon: '⏰',
      description: 'Pick your interview time'
    },
    {
      id: SchedulingStep.SELECT_MODE,
      title: 'Interview Format',
      icon: '🎯',
      description: 'Choose interview type'
    }
  ];

  return (
    <div class="w-full max-w-4xl mx-auto mb-8">
      {/* Mobile Progress Bar */}
      <div class="block md:hidden mb-6">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium text-gray-900">Progress</span>
          <span class="text-sm text-gray-600">
            {completedSteps.length + (currentStep !== SchedulingStep.WELCOME ? 1 : 0)} of {steps.length}
          </span>
        </div>
        <progress 
          class="w-full bg-gray-200 rounded-full h-2" 
          value={completedSteps.length + (currentStep !== SchedulingStep.WELCOME ? 1 : 0)} 
          max={steps.length}
        >
          <div class="bg-blue-600 h-2 rounded-full" style={`width: ${((completedSteps.length + (currentStep !== SchedulingStep.WELCOME ? 1 : 0)) / steps.length) * 100}%`}></div>
        </progress>
        <div class="mt-2 text-center">
          <p class="text-sm font-medium text-primary">
            {steps.find(s => s.id === currentStep)?.title || 'Getting Started'}
          </p>
          <p class="text-xs text-gray-700">
            {steps.find(s => s.id === currentStep)?.description || 'Welcome to our interview scheduler'}
          </p>
        </div>
      </div>

      {/* Desktop Stepper */}
      <div class="hidden md:block">
        <ul class="flex justify-between w-full">
          {steps.map((step, index) => {
            const isCompleted = completedSteps.includes(step.id);
            const isCurrent = currentStep === step.id;
            const stepClickable = completedSteps.includes(step.id) || currentStep === step.id;
            
            const stepClass = isCompleted 
              ? 'step step-primary' 
              : isCurrent 
              ? 'step step-primary step-accent'
              : 'step';
            
            return (
              <li 
                key={step.id}
                class={`${stepClass} ${stepClickable ? 'cursor-pointer' : ''}`}
                data-content={isCompleted ? '✓' : step.icon}
                onClick$={() => stepClickable && onStepClick(step.id)}
              >
                <div class="text-left ml-4">
                  <div class="font-medium text-sm text-gray-600">
                    {step.title}
                  </div>
                  <div class="text-xs text-gray-500 mt-1">
                    {step.description}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Step Details Card */}
      <div class="hidden lg:block mt-6">
        <div class="bg-white rounded-lg shadow-sm border border-gray-200">
          <div class="p-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <span class="text-2xl">
                  {completedSteps.includes(currentStep) ? '✅' : steps.find(s => s.id === currentStep)?.icon || '🚀'}
                </span>
                <div>
                  <h3 class="font-semibold text-gray-900">
                    {currentStep === SchedulingStep.WELCOME 
                      ? 'Welcome' 
                      : steps.find(s => s.id === currentStep)?.title || 'Getting Started'
                    }
                  </h3>
                  <p class="text-sm text-gray-700">
                    {currentStep === SchedulingStep.WELCOME 
                      ? 'Let\'s get started with scheduling your interview'
                      : steps.find(s => s.id === currentStep)?.description || 'Welcome to our interview scheduler'
                    }
                  </p>
                </div>
              </div>
              
              {/* Quick Navigation */}
              <div class="flex items-center gap-2">
                {steps.map((step, index) => {
                  const isCompleted = completedSteps.includes(step.id);
                  const isCurrent = currentStep === step.id;
                  const stepClickable = completedSteps.includes(step.id) || currentStep === step.id;
                  
                  const btnClass = isCompleted 
                    ? 'btn btn-xs btn-success' 
                    : isCurrent
                    ? 'btn btn-xs btn-primary'
                    : 'btn btn-xs btn-ghost';
                  
                  return (
                    <button
                      key={step.id}
                      class={`${btnClass} ${stepClickable ? '' : 'btn-disabled'}`}
                      onClick$={() => stepClickable && onStepClick(step.id)}
                      disabled={!stepClickable}
                    >
                      {isCompleted ? '✓' : index + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessibility Helper */}
      <div class="sr-only" aria-live="polite" aria-atomic="true">
        Current step: {currentStep === SchedulingStep.WELCOME 
          ? 'Welcome' 
          : steps.find(s => s.id === currentStep)?.title || 'Getting Started'
        }. 
        {completedSteps.length} of {steps.length} steps completed.
      </div>
    </div>
  );
});