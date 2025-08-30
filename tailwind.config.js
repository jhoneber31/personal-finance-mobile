/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./modules/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      boxShadow: {
        "account-card": "0 4px 15px rgba(0, 0, 0, 0.06)",
      },
      colors: {
        "white-primary": "#f8fafc",
        "cool-gray": "#64748b",
        "dark-slate": "#1e293b",
        "esmerald": "#10b981",
        "sky-blue": "#4facfe"
      },
      backgroundImage: {
        "gradient-header": "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      },
      fontFamily: {
        robotoRegular: ["Roboto-Regular"],
        robotoMedium: ["Roboto-Medium"],
        robotoBold: ["Roboto-Bold"],
      },
    },
  },
  plugins: [],
};
