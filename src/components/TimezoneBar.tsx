import { component$, useSignal, $ } from '@builder.io/qwik';
import type { TimezoneBarProps } from '../types';

export const TimezoneBar = component$<TimezoneBarProps>(({ 
  selectedTimezone, 
  availableTimezones, 
  onTimezoneChange 
}) => {
  const isDropdownOpen = useSignal(false);

  const handleTimezoneSelect = $((timezone: string) => {
    onTimezoneChange(timezone);
    isDropdownOpen.value = false;
  });

  const selectedTz = availableTimezones.find(tz => tz.code === selectedTimezone);
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC' // In a real app, you'd calculate this based on the selected timezone
  });

  return (
    <div class="bg-base-200/50 rounded-lg p-4 mb-6">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Timezone Info */}
        <div class="flex items-center gap-3">
          <span class="text-2xl">🌍</span>
          <div>
            <p class="text-sm text-gray-600">
              You're seeing slots in
            </p>
            <p class="font-semibold text-gray-900">
              {selectedTz?.name || 'Unknown Timezone'} ({selectedTz?.offset || 'UTC'})
            </p>
          </div>
        </div>

        {/* Current Time & Timezone Selector */}
        <div class="flex items-center gap-4">
          {/* Current Time Display */}
          <div class="text-center hidden sm:block">
            <p class="text-xs text-gray-500">Current time</p>
            <p class="font-mono text-sm font-medium text-gray-900">
              {currentTime}
            </p>
          </div>

          {/* Timezone Dropdown */}
          <div class="dropdown dropdown-end">
            <div 
              tabIndex={0} 
              role="button" 
              class="bg-white border border-gray-300 hover:border-gray-400 text-sm px-3 py-1 rounded-md flex items-center gap-2 transition-colors"
              onClick$={() => isDropdownOpen.value = !isDropdownOpen.value}
            >
              <span class="hidden sm:inline">Change</span>
              <span class="sm:hidden">🌍</span>
              <svg 
                class="w-4 h-4 transition-transform duration-200" 
                class:rotate-180={isDropdownOpen.value}
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            
            {isDropdownOpen.value && (
              <ul 
                tabIndex={0} 
                class="dropdown-content z-[1] menu p-2 shadow-lg bg-base-100 rounded-box w-80 border border-base-200 max-h-64 overflow-y-auto"
              >
                <li class="menu-title">
                  <span>Select your timezone</span>
                </li>
                {availableTimezones.map((tz) => (
                  <li key={tz.code}>
                    <button
                      class={`flex items-center justify-between w-full ${
                        selectedTimezone === tz.code ? 'active' : ''
                      }`}
                      onClick$={() => handleTimezoneSelect(tz.code)}
                    >
                      <div class="flex-1 text-left">
                        <div class="font-medium">{tz.name}</div>
                        <div class="text-xs text-gray-500">
                          GMT {tz.offset}
                        </div>
                      </div>
                      <div class="text-xs font-mono text-gray-600">
                        {tz.code}
                      </div>
                      {selectedTimezone === tz.code && (
                        <span class="text-primary ml-2">✓</span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Current Time */}
      <div class="block sm:hidden mt-3 pt-3 border-t border-base-300">
        <div class="flex items-center justify-between">
          <span class="text-sm text-gray-600">Current time:</span>
          <span class="font-mono text-sm font-medium text-gray-900">
            {currentTime}
          </span>
        </div>
      </div>

      {/* Helpful Note */}
      <div class="mt-4 p-3 bg-info/10 rounded border border-info/20">
        <div class="flex items-start gap-2">
          <span class="text-info text-sm">💡</span>
          <p class="text-xs text-gray-700 leading-relaxed">
            All interview times are displayed in your selected timezone. 
            You'll receive calendar invitations with the correct time conversion.
          </p>
        </div>
      </div>
    </div>
  );
});