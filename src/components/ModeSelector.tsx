import { component$, useSignal, $ } from '@builder.io/qwik';
import type { ModeSelectorProps } from '../types';

export const ModeSelector = component$<ModeSelectorProps>(({ 
  modes, 
  selectedMode, 
  onModeSelect 
}) => {
  const expandedMode = useSignal<string | null>(null);

  const handleModeClick = $((mode: any) => {
    if (selectedMode?.id === mode.id) {
      // If already selected, toggle expansion
      expandedMode.value = expandedMode.value === mode.id ? null : mode.id;
    } else {
      // Select the mode and expand it
      onModeSelect(mode);
      expandedMode.value = mode.id;
    }
  });

  const handleExpandToggle = $((modeId: string) => {
    expandedMode.value = expandedMode.value === modeId ? null : modeId;
  });

  return (
    <div class="w-full max-w-4xl mx-auto">
      <div class="flex items-center gap-3 mb-6">
        <span class="text-2xl">🎯</span>
        <div>
          <h3 class="text-xl font-semibold text-gray-900">Interview Format</h3>
          <p class="text-sm text-gray-600">Choose how you'd like to conduct the interview</p>
        </div>
      </div>

      <div class="grid md:grid-cols-3 gap-4">
        {modes.map((mode) => {
          const isSelected = selectedMode?.id === mode.id;
          const isExpanded = expandedMode.value === mode.id;
          
          return (
            <div key={mode.id} class="space-y-2">
              {/* Mode Card */}
              <button
                class={`
                  bg-white rounded-lg shadow-md w-full text-left transition-all duration-300
                  ${isSelected 
                    ? 'ring-2 ring-primary bg-primary/5 shadow-lg scale-102' 
                    : 'hover:shadow-md hover:scale-101 border border-base-300'
                  }
                `}
                onClick$={() => handleModeClick(mode)}
                aria-expanded={isExpanded}
                aria-controls={`mode-details-${mode.id}`}
              >
                <div class="p-6">
                  <div class="flex items-center justify-between">
                    <div class="flex items-center gap-4">
                      <span class="text-3xl" role="img" aria-label={mode.name}>
                        {mode.icon}
                      </span>
                      <div>
                        <h4 class="font-semibold text-lg text-gray-900">
                          {mode.name}
                        </h4>
                        <p class="text-sm text-gray-600">
                          {mode.description}
                        </p>
                      </div>
                    </div>
                    
                    <div class="flex items-center gap-2">
                      {isSelected && (
                        <span class="text-primary">
                          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                          </svg>
                        </span>
                      )}
                      
                      <button
                        class="p-1 rounded-full hover:bg-gray-100 transition-colors"
                        onClick$={(e) => {
                          e.stopPropagation();
                          handleExpandToggle(mode.id);
                        }}
                        aria-label={`${isExpanded ? 'Hide' : 'Show'} details for ${mode.name}`}
                      >
                        <svg 
                          class={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div 
                  id={`mode-details-${mode.id}`}
                  class="bg-white border border-gray-200 rounded-lg mt-2"
                >
                  <div class="p-4 space-y-4">
                    {/* Instructions */}
                    <div>
                      <h5 class="font-medium text-gray-900 mb-2 flex items-center gap-2">
                        <span class="text-info">📋</span>
                        What to expect
                      </h5>
                      <p class="text-sm text-gray-700 leading-relaxed">
                        {mode.instructions}
                      </p>
                    </div>

                    {/* Requirements */}
                    {mode.requirements && mode.requirements.length > 0 && (
                      <div>
                        <h5 class="font-medium text-gray-900 mb-2 flex items-center gap-2">
                          <span class="text-warning">⚡</span>
                          Requirements
                        </h5>
                        <ul class="space-y-1">
                          {mode.requirements.map((req: string, index: number) => (
                            <li key={index} class="text-sm text-gray-700 flex items-start gap-2">
                              <span class="text-success text-xs mt-1">✓</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Mode-specific additional info */}
                    {mode.id === 'video' && (
                      <div class="bg-info/10 border border-info/20 rounded p-3">
                        <div class="flex items-start gap-2">
                          <span class="text-info">💡</span>
                          <div class="text-xs text-gray-700">
                            <strong>Pro tip:</strong> Test your camera and mic beforehand. 
                            We'll send a test link 30 minutes before the interview.
                          </div>
                        </div>
                      </div>
                    )}

                    {mode.id === 'phone' && (
                      <div class="bg-warning/10 border border-warning/20 rounded p-3">
                        <div class="flex items-start gap-2">
                          <span class="text-warning">📞</span>
                          <div class="text-xs text-gray-700">
                            <strong>Note:</strong> We'll call you 2-3 minutes after the scheduled time. 
                            Please keep your phone handy.
                          </div>
                        </div>
                      </div>
                    )}

                    {mode.id === 'in-person' && (
                      <div class="bg-success/10 border border-success/20 rounded p-3">
                        <div class="flex items-start gap-2">
                          <span class="text-success">🏢</span>
                          <div class="text-xs text-gray-700">
                            <strong>Location:</strong> TechInnovate Solutions Office, 
                            123 Innovation Drive, San Francisco, CA 94102
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selection Summary */}
      {selectedMode && (
        <div class="mt-8 p-4 bg-primary/10 border border-primary/20 rounded-lg">
          <div class="flex items-center gap-3">
            <span class="text-2xl">{selectedMode.icon}</span>
            <div>
              <h4 class="font-semibold text-primary">Selected: {selectedMode.name}</h4>
              <p class="text-sm text-gray-700">{selectedMode.description}</p>
            </div>
          </div>
        </div>
      )}

      {/* Accessibility Helper */}
      <div class="sr-only" aria-live="polite">
        {selectedMode 
          ? `Selected interview format: ${selectedMode.name}`
          : 'No interview format selected'
        }
      </div>
    </div>
  );
});