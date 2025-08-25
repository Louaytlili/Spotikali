module.exports = {
  plugins: [
    // Tailwind's PostCSS plugin is disabled temporarily because the installed
    // tailwind runtime is causing the build to initialize incorrectly. Keep
    // only autoprefixer active to allow the app to build with fallback CSS.
    // Re-enable require('@tailwindcss/postcss') after resolving the tailwind runtime.
    require('autoprefixer'),
  ],
};
