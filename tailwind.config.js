/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "background": "#000000",
        "surface": "#000000",
        "on-background": "#FFFFFF",
        "on-surface": "#FFFFFF",
        "primary": "#FFFFFF",
        "on-primary": "#000000",
        "secondary": "#FFFFFF",
        "tertiary": "#FFFFFF",
        "outline": "#FFFFFF",
        "outline-variant": "rgba(255, 255, 255, 0.2)",
        "surface-container": "#000000",
        "surface-container-low": "#000000",
        "surface-container-high": "#000000",
        "on-surface-variant": "rgba(255, 255, 255, 0.7)"
      },
      "borderRadius": {
        "DEFAULT": "0rem",
        "lg": "0rem",
        "xl": "0rem",
        "full": "9999px"
      },
      "spacing": {
        "margin-mobile": "20px",
        "unit": "8px",
        "gutter": "32px",
        "container-max": "1280px",
        "margin-desktop": "64px",
        "section-gap": "120px"
      },
      "fontFamily": {
        "body-md": ["Space Grotesk", "sans-serif"],
        "label-caps": ["Sora", "sans-serif"],
        "headline-lg-mobile": ["Cormorant Garamond", "serif"],
        "headline-lg": ["Cormorant Garamond", "serif"],
        "headline-xl": ["Cormorant Garamond", "serif"],
        "body-lg": ["Space Grotesk", "sans-serif"]
      },
      "fontSize": {
        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
        "label-caps": ["12px", {"lineHeight": "16px", "letterSpacing": "0.15em", "fontWeight": "600"}],
        "headline-lg-mobile": ["32px", {"lineHeight": "38px", "fontWeight": "700"}],
        "headline-lg": ["48px", {"lineHeight": "56px", "fontWeight": "700"}],
        "headline-xl": ["80px", {"lineHeight": "90px", "letterSpacing": "-0.04em", "fontWeight": "800"}],
        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}]
      }
    },
  },
  plugins: [],
}
