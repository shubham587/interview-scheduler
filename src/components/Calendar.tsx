import { component$, useSignal, $ } from '@builder.io/qwik';
import type { CalendarProps, TimeSlot } from '../types';

export const Calendar = component$<CalendarProps>(({ 
  availableDates, 
  selectedDate, 
  onDateSelect,
  timezone 
}) => {
  const selectedDateSlots = useSignal<TimeSlot[]>([]);
  const selectedTimeSlot = useSignal<TimeSlot | undefined>();

  const handleDateClick = $((date: string) => {
    onDateSelect(date);
    const dateSlot = availableDates.find(d => d.date === date);
    selectedDateSlots.value = dateSlot?.times || [];
    selectedTimeSlot.value = undefined;
  });

  const handleTimeSlotClick = $((slot: TimeSlot) => {
    if (slot.available) {
      selectedTimeSlot.value = slot;
    }
  });

  // Format date for display
  const formatDateDisplay = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNumber: date.getDate(),
      month: date.toLocaleDateString('en-US', { month: 'short' })
    };
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div class="w-full max-w-6xl mx-auto">
      <div class="grid lg:grid-cols-2 gap-8">
        {/* Date Selection */}
        <div class="space-y-4">
          <div class="flex items-center gap-3 mb-6">
            <span class="text-2xl">📅</span>
            <div>
              <h3 class="text-xl font-semibold text-gray-900">Select a Date</h3>
              <p class="text-sm text-gray-600">Choose your preferred interview date</p>
            </div>
          </div>

          {/* Date Grid */}
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {availableDates.map((dateSlot) => {
              const { dayName, dayNumber, month } = formatDateDisplay(dateSlot.date);
              const isSelected = selectedDate === dateSlot.date;
              const isPast = dateSlot.date < today;
              const hasAvailableSlots = dateSlot.times.some((slot: TimeSlot) => slot.available);
              
              return (
                <button
                  key={dateSlot.date}
                  class={`
                    bg-white rounded-lg h-20 transition-all duration-200 shadow-sm
                    ${isSelected 
                      ? 'bg-primary text-primary-content shadow-lg scale-105' 
                      : hasAvailableSlots 
                      ? 'bg-base-100 hover:bg-base-200 border border-base-300 hover:border-primary hover:scale-102' 
                      : 'bg-base-200 opacity-50 cursor-not-allowed'
                    }
                    ${isPast ? 'opacity-30 cursor-not-allowed' : ''}
                  `}
                  onClick$={() => !isPast && hasAvailableSlots && handleDateClick(dateSlot.date)}
                  disabled={isPast || !hasAvailableSlots}
                  aria-label={`Select ${dateSlot.dayName}, ${month} ${dayNumber}`}
                >
                  <div class="flex flex-col items-center justify-center p-2 h-full">
                    <div class="text-xs font-medium text-gray-800">{dayName}</div>
                    <div class="text-lg font-bold text-gray-900">{dayNumber}</div>
                    <div class="text-xs text-gray-700">{month}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Date Selection Hint */}
          {!selectedDate && (
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <span class="text-xl">💡</span>
              <div>
                <div class="font-medium text-gray-900">Pick a date to see available time slots</div>
                <div class="text-sm text-gray-700">Green dates have available appointments</div>
              </div>
            </div>
          )}
        </div>

        {/* Time Slot Selection */}
        <div class="space-y-4">
          <div class="flex items-center gap-3 mb-6">
            <span class="text-2xl">⏰</span>
            <div>
              <h3 class="text-xl font-semibold text-gray-900">Select a Time</h3>
              <p class="text-sm text-gray-600">
                {selectedDate 
                  ? `Available slots for ${formatDateDisplay(selectedDate).dayName}, ${formatDateDisplay(selectedDate).month} ${formatDateDisplay(selectedDate).dayNumber}`
                  : 'Choose a date first'
                }
              </p>
            </div>
          </div>

          {selectedDate ? (
            <div class="space-y-3">
              {selectedDateSlots.value.length > 0 ? (
                <>
                  <div class="grid grid-cols-2 gap-3">
                    {selectedDateSlots.value.map((slot) => (
                      <button
                        key={slot.id}
                        class="
                          bg-white border-2 rounded-lg h-14 flex flex-col justify-center items-center gap-1 transition-all duration-200 text-sm font-medium
                          ${selectedTimeSlot.value?.id === slot.id
                            ? 'border-blue-500 bg-blue-500 text-white shadow-lg scale-105'
                            : slot.available
                            ? 'border-blue-200 hover:border-blue-400 hover:scale-102 text-gray-700'
                            : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed'
                          }
                        "
                        onClick$={() => handleTimeSlotClick(slot)}
                        disabled={!slot.available}
                        aria-label={`${slot.time} - ${slot.available ? 'Available' : 'Unavailable'}`}
                      >
                        <span class="font-semibold text-gray-900">{slot.time}</span>
                        <span class="text-xs text-gray-700">{slot.duration} min</span>
                        {!slot.available && (
                          <span class="text-xs text-error">Booked</span>
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Legend */}
                  <div class="flex items-center gap-4 text-xs text-gray-700 mt-4">
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 bg-primary rounded"></div>
                      <span>Available</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <div class="w-3 h-3 bg-base-300 rounded"></div>
                      <span>Booked</span>
                    </div>
                  </div>
                </>
              ) : (
                <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <span class="text-xl">😔</span>
                  <div>
                    <div class="font-medium text-gray-900">No slots available</div>
                    <div class="text-sm text-gray-700">Please try a different date</div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div class="flex items-center justify-center h-32 bg-base-200 rounded-lg border-2 border-dashed border-base-300">
              <div class="text-center text-gray-400">
                <div class="text-4xl mb-2">📅</div>
                <p class="text-sm">Select a date to view time slots</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Selected Summary */}
      {selectedDate && selectedTimeSlot.value && (
        <div class="mt-8 p-4 bg-success/10 border border-success/20 rounded-lg">
          <div class="flex items-center gap-3">
            <span class="text-2xl">✅</span>
            <div>
              <h4 class="font-semibold text-success">Time Selected!</h4>
              <p class="text-sm text-gray-700">
                {formatDateDisplay(selectedDate).dayName}, {formatDateDisplay(selectedDate).month} {formatDateDisplay(selectedDate).dayNumber} at {selectedTimeSlot.value.time} ({timezone})
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Accessibility Helper */}
      <div class="sr-only" aria-live="polite">
        {selectedDate 
          ? `Selected date: ${selectedDate}${selectedTimeSlot.value ? `, time: ${selectedTimeSlot.value.time}` : ''}`
          : 'No date selected'
        }
      </div>
    </div>
  );
});