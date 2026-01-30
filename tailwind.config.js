/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#ffffff',        // Background Utama: PUTIH
        surface: '#f9fafb',   // Background Card/Sidebar: Abu Sangat Terang
        txt: '#000000',       // Teks Utama: HITAM
        muted: '#525252',     // Teks Sekunder: Abu Tua
        border: '#e5e5e5',    // Garis: Abu Terang
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Pastikan font Inter terinstall/diimport
        mono: ['monospace'], 
      },
      animation: {
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}