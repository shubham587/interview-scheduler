import { component$, useSignal, $ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import { WelcomeCard } from "../components/WelcomeCard";
import { Stepper } from "../components/Stepper";
import { TimezoneBar } from "../components/TimezoneBar";
import { Calendar } from "../components/Calendar";
import { ModeSelector } from "../components/ModeSelector";
import { SummaryCard } from "../components/SummaryCard";
import { currentCompany, currentRecruiter, currentJob, interviewModes } from "../dummy/recruiter";
import { availableSlots, timezones } from "../dummy/slots";
import { SchedulingStep } from "../types";
import type { AppState, TimeSlot, InterviewMode, DateSlot } from "../types";

export default component$(() => {
  // Application state
  const currentStep = useSignal<SchedulingStep>(SchedulingStep.WELCOME);
  const completedSteps = useSignal<SchedulingStep[]>([]);
  const selectedDate = useSignal<string | undefined>(undefined);
  const selectedTimeSlot = useSignal<TimeSlot | undefined>(undefined);
  const selectedMode = useSignal<InterviewMode | undefined>(undefined);
  const selectedTimezone = useSignal<string>('America/New_York');
  const showSuccessToast = useSignal<boolean>(false);
  const isConfirming = useSignal<boolean>(false);

  // Event handlers
  const handleStepClick = $((step: SchedulingStep) => {
    currentStep.value = step;
  });

  const handleDateSelect = $((date: string) => {
    selectedDate.value = date;
    if (!completedSteps.value.includes(SchedulingStep.SELECT_DATE)) {
      completedSteps.value = [...completedSteps.value, SchedulingStep.SELECT_DATE];
    }
    currentStep.value = SchedulingStep.SELECT_TIME;
  });

  const handleTimeSlotSelect = $((slot: TimeSlot) => {
    selectedTimeSlot.value = slot;
    if (!completedSteps.value.includes(SchedulingStep.SELECT_TIME)) {
      completedSteps.value = [...completedSteps.value, SchedulingStep.SELECT_TIME];
    }
    currentStep.value = SchedulingStep.SELECT_MODE;
  });

  const handleModeSelect = $((mode: InterviewMode) => {
    selectedMode.value = mode;
    if (!completedSteps.value.includes(SchedulingStep.SELECT_MODE)) {
      completedSteps.value = [...completedSteps.value, SchedulingStep.SELECT_MODE];
    }
    currentStep.value = SchedulingStep.SUMMARY;
  });

  const handleTimezoneChange = $((timezone: string) => {
    selectedTimezone.value = timezone;
  });

  const handleEdit = $((step: SchedulingStep) => {
    currentStep.value = step;
  });

  const startScheduling = $(() => {
    currentStep.value = SchedulingStep.SELECT_DATE;
  });

  const handleConfirmInterview = $(async () => {
    isConfirming.value = true;
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Show success toast
    showSuccessToast.value = true;
    
    // Move to confirmation step
    currentStep.value = SchedulingStep.CONFIRMATION;
    completedSteps.value = [...completedSteps.value, SchedulingStep.SUMMARY];
    
    isConfirming.value = false;
    
    // Auto-hide toast after 5 seconds
    setTimeout(() => {
      showSuccessToast.value = false;
    }, 5000);
  });

  return (
    <div class="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100" data-theme="interview">
      {/* Timezone Bar - Always visible */}
      <TimezoneBar 
        selectedTimezone={selectedTimezone.value}
        availableTimezones={timezones}
        onTimezoneChange={handleTimezoneChange}
      />

      <div class="container mx-auto px-4 py-8 max-w-6xl">
        {/* Stepper - Hidden on welcome step */}
        {currentStep.value !== SchedulingStep.WELCOME && (
          <Stepper 
            currentStep={currentStep.value}
            completedSteps={completedSteps.value}
            onStepClick={handleStepClick}
          />
        )}

        {/* Main Content Based on Current Step */}
        <div class="mt-8">
          {/* Welcome Step */}
          {currentStep.value === SchedulingStep.WELCOME && (
            <div class="max-w-4xl mx-auto">
              <WelcomeCard 
                recruiter={currentRecruiter}
                company={currentCompany}
                job={currentJob}
              />
              <div class="text-center mt-8">
                <button 
                  class="btn btn-primary btn-lg shadow-colorful hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  onClick$={startScheduling}
                >
                  Schedule Interview
                  <svg class="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Date Selection Step */}
          {currentStep.value === SchedulingStep.SELECT_DATE && (
            <div class="max-w-4xl mx-auto">
              <div class="text-center mb-8">
                <h2 class="text-3xl font-bold text-gradient mb-2">
                  📅 Choose Your Interview Date
                </h2>
                <p class="text-gray-700 text-lg">
                  Select a date that works best for you
                </p>
              </div>
              <Calendar 
                availableDates={availableSlots}
                selectedDate={selectedDate.value}
                onDateSelect={handleDateSelect}
                timezone={selectedTimezone.value}
              />
            </div>
          )}

          {/* Time Selection Step */}
          {currentStep.value === SchedulingStep.SELECT_TIME && selectedDate.value && (
            <div class="max-w-4xl mx-auto">
              <div class="text-center mb-8">
                <h2 class="text-3xl font-bold text-gradient mb-2">
                  ⏰ Select Interview Time
                </h2>
                <p class="text-gray-700 text-lg">
                  Available time slots for {selectedDate.value}
                </p>
              </div>
              {/* Time slot selection would go here - using available slots for selected date */}
              <div class="grid md:grid-cols-3 gap-4">
                {availableSlots
                  .find((slot: DateSlot) => slot.date === selectedDate.value)?.times
                  .filter((slot: TimeSlot) => slot.available)
                  .map((slot: TimeSlot) => (
                    <button 
                      key={slot.id}
                      class={`btn ${selectedTimeSlot.value?.id === slot.id ? 'btn-primary shadow-colorful' : 'btn-outline btn-primary hover:btn-primary'} btn-lg transform hover:scale-105 transition-all duration-200`}
                      onClick$={() => handleTimeSlotSelect(slot)}
                    >
                      {slot.time}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Mode Selection Step */}
          {currentStep.value === SchedulingStep.SELECT_MODE && (
            <div class="max-w-4xl mx-auto">
              <div class="text-center mb-8">
                <h2 class="text-3xl font-bold text-gradient mb-2">
                  🎯 Choose Interview Format
                </h2>
                <p class="text-gray-700 text-lg">
                  How would you prefer to conduct the interview?
                </p>
              </div>
              <ModeSelector 
                modes={interviewModes}
                selectedMode={selectedMode.value}
                onModeSelect={handleModeSelect}
              />
            </div>
          )}

          {/* Summary Step */}
          {currentStep.value === SchedulingStep.SUMMARY && (
            <div class="max-w-4xl mx-auto">
              <div class="text-center mb-8">
                <h2 class="text-3xl font-bold text-gradient mb-2">
                  📋 Review Your Interview Details
                </h2>
                <p class="text-gray-700 text-lg">
                  Please review and confirm your interview appointment
                </p>
              </div>
              <SummaryCard 
                selectedDate={selectedDate.value}
                selectedTimeSlot={selectedTimeSlot.value}
                selectedMode={selectedMode.value}
                recruiter={currentRecruiter}
                company={currentCompany}
                job={currentJob}
                onEdit={handleEdit}
              />
              <div class="text-center mt-8">
                <button 
                  class="btn btn-primary btn-lg shadow-colorful hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  onClick$={handleConfirmInterview}
                  disabled={isConfirming.value}
                >
                  {isConfirming.value ? (
                    <>
                      <span class="loading loading-spinner loading-sm mr-2"></span>
                      Confirming...
                    </>
                  ) : (
                    <>
                      Confirm Interview
                      <svg class="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Confirmation Success Step */}
          {currentStep.value === SchedulingStep.CONFIRMATION && (
            <div class="max-w-4xl mx-auto text-center">
              {/* Success Animation */}
              <div class="mb-8">
                <div class="inline-flex items-center justify-center w-32 h-32 bg-green-100 rounded-full mb-6 animate-pulse">
                  <svg class="w-16 h-16 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 class="text-4xl font-bold text-green-600 mb-4">
                  🎉 Interview Scheduled!
                </h2>
                <p class="text-xl text-gray-700 mb-8">
                  Your interview has been successfully scheduled. We're excited to meet you!
                </p>
              </div>

              {/* Interview Details Card */}
              <div class="bg-white rounded-lg shadow-xl p-8 mb-8">
                <h3 class="text-2xl font-semibold text-gray-900 mb-6">Interview Details</h3>
                <div class="grid md:grid-cols-2 gap-6 text-left">
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-2">📅 Date & Time</h4>
                    <p class="text-gray-700">
                      {selectedDate.value && selectedTimeSlot.value && (
                        `${new Date(selectedDate.value).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })} at ${selectedTimeSlot.value.time}`
                      )}
                    </p>
                    <p class="text-sm text-gray-600">({selectedTimezone.value})</p>
                  </div>
                  
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-2">🎯 Format</h4>
                    <p class="text-gray-700">
                      {selectedMode.value?.icon} {selectedMode.value?.name}
                    </p>
                    <p class="text-sm text-gray-600">{selectedMode.value?.description}</p>
                  </div>
                  
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-2">🏢 Company</h4>
                    <p class="text-gray-700">{currentCompany.name}</p>
                    <p class="text-sm text-gray-600">{currentJob.title}</p>
                  </div>
                  
                  <div>
                    <h4 class="font-semibold text-gray-900 mb-2">👨‍💼 Interviewer</h4>
                    <p class="text-gray-700">{currentRecruiter.name}</p>
                    <p class="text-sm text-gray-600">{currentRecruiter.role}</p>
                  </div>
                </div>
              </div>

              {/* Next Steps */}
              <div class="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
                <h3 class="text-lg font-semibold text-blue-900 mb-3">📨 What happens next?</h3>
                <div class="text-left space-y-2 text-blue-800">
                  <p>✅ You'll receive a calendar invitation within 5 minutes</p>
                  <p>✅ We'll send a confirmation email with all the details</p>
                  <p>✅ {selectedMode.value?.id === 'video' ? 'Video meeting link will be included' : selectedMode.value?.id === 'phone' ? 'We\'ll call you at the scheduled time' : 'Office address and directions will be provided'}</p>
                  <p>✅ You can reschedule up to 24 hours before the interview</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <button class="btn btn-outline btn-primary">
                  📅 Add to Calendar
                </button>
                <button class="btn btn-outline btn-secondary">
                  📧 Email Reminder
                </button>
                <button 
                  class="btn btn-primary"
                  onClick$={() => {
                    currentStep.value = SchedulingStep.WELCOME;
                    completedSteps.value = [];
                    selectedDate.value = undefined;
                    selectedTimeSlot.value = undefined;
                    selectedMode.value = undefined;
                  }}
                >
                  🏠 Back to Home
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Success Toast */}
      {showSuccessToast.value && (
        <div class="toast toast-top toast-end z-50">
          <div class="alert alert-success shadow-lg">
            <div class="flex items-center">
              <svg class="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 class="font-bold">Interview Scheduled!</h3>
                <div class="text-sm opacity-75">You'll receive a confirmation email shortly.</div>
              </div>
            </div>
            <button 
              class="btn btn-sm btn-circle btn-ghost ml-2"
              onClick$={() => showSuccessToast.value = false}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

export const head: DocumentHead = {
  title: "Schedule Interview - TechInnovate Solutions",
  meta: [
    {
      name: "description",
      content: "Schedule your interview with TechInnovate Solutions. Professional interview scheduling platform for seamless candidate experience.",
    },
    {
      name: "keywords",
      content: "interview scheduling, job interview, TechInnovate Solutions, career opportunities",
    },
  ],
};
