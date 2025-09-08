/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require('daisyui'),
    require('@tailwindcss/typography'),
  ],
  daisyui: {
    themes: [
      "light",
      "dark",
      {
        interview: {
          "primary": "#2563eb",          // Vibrant blue
          "primary-content": "#ffffff",   // White text on primary
          "secondary": "#7c3aed",        // Rich purple  
          "secondary-content": "#ffffff", // White text on secondary
          "accent": "#059669",           // Professional green
          "accent-content": "#ffffff",    // White text on accent
          "neutral": "#374151",          // Warm gray
          "neutral-content": "#f9fafb",   // Light text on neutral
          "base-100": "#ffffff",         // Pure white background
          "base-200": "#f8fafc",         // Very light gray
          "base-300": "#e2e8f0",         // Light gray
          "base-content": "#111827",     // Very dark text for high contrast
          "info": "#0891b2",             // Cyan info
          "info-content": "#ffffff",     // White text on info
          "success": "#059669",          // Green success
          "success-content": "#ffffff",  // White text on success
          "warning": "#d97706",          // Orange warning
          "warning-content": "#ffffff",  // White text on warning
          "error": "#dc2626",            // Red error
          "error-content": "#ffffff",    // White text on error
        },
      },
    ],
  },
}