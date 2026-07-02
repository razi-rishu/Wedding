/** @type {import("prettier").Config} */
const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  // Tailwind v4 is configured in CSS — point the plugin at our stylesheet so it
  // understands custom theme tokens when sorting classes.
  tailwindStylesheet: "./src/app/globals.css",
};

export default config;
