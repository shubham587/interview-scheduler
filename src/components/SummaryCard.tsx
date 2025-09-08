import { component$, $ } from '@builder.io/qwik';
import type { SummaryCardProps } from '../types';
import { SchedulingStep } from '../types';

export const SummaryCard = component$<SummaryCardProps>(({ 
  selectedDate, 
  selectedTimeSlot, 
  selectedMode, 
  candidateInfo, 
  recruiter, 
  company, 
  job, 
  onEdit 
}) => {
  // Format date for display
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleEditClick = $((step: SchedulingStep) => {
    onEdit(step);
  });

  const isComplete = selectedDate && selectedTimeSlot && selectedMode && candidateInfo;

  return (
    <div class="w-full max-w-4xl mx-auto">
      <div class="flex items-center gap-3 mb-6">
        <span class="text-2xl">📋</span>
        <div>
          <h3 class="text-xl font-semibold text-gray-900">Interview Summary</h3>
          <p class="text-sm text-gray-600">Review your interview details before confirming</p>
        </div>
      </div>

      <div class="grid lg:grid-cols-2 gap-6">
        {/* Interview Details */}
        <div class="space-y-4">
          {/* Date & Time */}
          <div class="bg-white border border-gray-200 rounded-lg">
            <div class="p-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="text-2xl">📅</span>
                  <div>
                    <h4 class="font-semibold text-gray-900">Date & Time</h4>
                    {selectedDate && selectedTimeSlot ? (
                      <div class="space-y-1">
                        <p class="text-sm text-gray-700">
                          {formatDate(selectedDate)}
                        </p>
                        <p class="text-sm font-medium text-primary">
                          {selectedTimeSlot.time} ({selectedTimeSlot.duration} minutes)
                        </p>
                      </div>
                    ) : (
                      <p class="text-sm text-gray-500">Not selected yet</p>
                    )}
                  </div>
                </div>
                <button
                  class="p-1 rounded-full hover:bg-gray-100 transition-colors"
                  onClick$={() => handleEditClick(SchedulingStep.SELECT_DATE)}
                  aria-label="Edit date and time"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Interview Format */}
          <div class="bg-white border border-gray-200 rounded-lg">
            <div class="p-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="text-2xl">{selectedMode?.icon || '🎯'}</span>
                  <div>
                    <h4 class="font-semibold text-gray-900">Interview Format</h4>
                    {selectedMode ? (
                      <div class="space-y-1">
                        <p class="text-sm font-medium text-primary">
                          {selectedMode.name}
                        </p>
                        <p class="text-sm text-gray-700">
                          {selectedMode.description}
                        </p>
                      </div>
                    ) : (
                      <p class="text-sm text-gray-500">Not selected yet</p>
                    )}
                  </div>
                </div>
                <button
                  class="p-1 rounded-full hover:bg-gray-100 transition-colors"
                  onClick$={() => handleEditClick(SchedulingStep.SELECT_DATE)}
                  aria-label="Edit interview format"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Candidate Information */}
          <div class="bg-white border border-gray-200 rounded-lg">
            <div class="p-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <span class="text-2xl">👤</span>
                  <div>
                    <h4 class="font-semibold text-gray-900">Your Information</h4>
                    {candidateInfo ? (
                      <div class="space-y-1">
                        <p class="text-sm font-medium text-primary">
                          {candidateInfo.fullName}
                        </p>
                        <p class="text-sm text-gray-700">
                          {candidateInfo.email}
                        </p>
                        {candidateInfo.phone && (
                          <p class="text-sm text-gray-700">
                            {candidateInfo.phone}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p class="text-sm text-gray-500">Not provided yet</p>
                    )}
                  </div>
                </div>
                <button
                  class="p-1 rounded-full hover:bg-gray-100 transition-colors"
                  onClick$={() => handleEditClick(SchedulingStep.CANDIDATE_INFO)}
                  aria-label="Edit candidate information"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Company & Position Details */}
        <div class="space-y-4">
          {/* Company Info */}
          <div class="bg-white border border-gray-200 rounded-lg">
            <div class="p-4">
              <div class="flex items-center gap-3 mb-3">
                <img 
                  src={company.logo} 
                  alt={`${company.name} logo`}
                  class="w-12 h-12 rounded-lg object-cover bg-base-200"
                  loading="lazy"
                />
                <div>
                  <h4 class="font-semibold text-gray-900">{company.name}</h4>
                  <p class="text-sm text-gray-600">{company.industry}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Position Details */}
          <div class="bg-white border border-gray-200 rounded-lg">
            <div class="p-4">
              <div class="flex items-center gap-3 mb-3">
                <span class="text-2xl">💼</span>
                <div>
                  <h4 class="font-semibold text-gray-900">Position</h4>
                  <p class="text-sm font-medium text-primary">{job.title}</p>
                  <p class="text-sm text-gray-600">{job.department} • {job.type}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interviewer Info */}
          <div class="bg-white border border-gray-200 rounded-lg">
            <div class="p-4">
              <div class="flex items-center gap-3">
                <img 
                  src={recruiter.profileImage} 
                  alt={`${recruiter.name} profile`}
                  class="w-12 h-12 rounded-full object-cover bg-base-200"
                  loading="lazy"
                />
                <div>
                  <h4 class="font-semibold text-gray-900">Your Interviewer</h4>
                  <p class="text-sm font-medium text-primary">{recruiter.name}</p>
                  <p class="text-sm text-gray-600">{recruiter.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Status */}
      {isComplete && (
        <div class="mt-6">
          <div class="bg-green-50 border border-green-200 rounded-lg p-4">
            <span class="text-2xl">✅</span>
            <div>
              <h4 class="font-bold">Ready to Schedule!</h4>
              <div class="text-sm">All information provided. You can proceed to confirm your interview.</div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div class="mt-6 flex gap-3 justify-end">
        <button 
          class="bg-white border border-gray-300 hover:border-gray-400 text-gray-700 px-4 py-2 rounded-md transition-colors"
          onClick$={() => handleEditClick(SchedulingStep.SELECT_DATE)}
        >
          <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
          </svg>
          Go Back
        </button>
        
        <button 
          class={`px-4 py-2 rounded-md transition-colors ${isComplete ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-gray-300 text-gray-700 cursor-not-allowed'}`}
          disabled={!isComplete}
          onClick$={() => isComplete && handleEditClick(SchedulingStep.CONFIRMATION)}
        >
          Confirm Interview
          <svg class="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
      </div>

      {/* Accessibility Helper */}
      <div class="sr-only" aria-live="polite">
        Interview summary: {isComplete ? 'All information complete' : 'Missing required information'}
      </div>
    </div>
  );
});