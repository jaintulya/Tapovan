import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Crest-Sampled Heritage / Sage Green (Primary Brand from Logo #5B7674)
        forest: {
          50: '#f2f6f5',
          100: '#e1edea',
          200: '#c2dcd6',
          300: '#9ac4bc',
          400: '#75aba1',
          500: '#5b7674', // Exact Logo Green from Crest
          600: '#466764',
          700: '#355653',
          800: '#284643',
          900: '#1e3835', // Deep brand green
          950: '#142725',
          DEFAULT: '#2d524f',
        },
        // Crest-Sampled Restrained Purple / Plum (Heritage Accent)
        plum: {
          50: '#f8f6f8',
          100: '#f0ecf1',
          200: '#e3dae4',
          300: '#cebfcf',
          400: '#b29bb4',
          500: '#957897',
          600: '#7a5d7c',
          700: '#664c67',
          800: '#553f56',
          900: '#473648',
          DEFAULT: '#5f4c5f', // Crest plum
        },
        // Crest-Sampled Muted Gold / Warm Brass
        gold: {
          50: '#fbf8f0',
          100: '#f5eedb',
          200: '#ebdbb4',
          300: '#dfc488',
          400: '#d3ab5e',
          500: '#c29b38', // Crest gold
          600: '#a77f2c',
          700: '#856124',
          800: '#6d4f23',
          900: '#5c4221',
          DEFAULT: '#c29b38',
        },
        // Charcoal & Slate (Warm Neutral Reading Text)
        charcoal: {
          50: '#f6f7f7',
          100: '#eceeee',
          200: '#d5d9da',
          300: '#b0b8ba',
          400: '#849194',
          500: '#647276',
          600: '#525e62',
          700: '#434d50',
          800: '#373f41',
          900: '#1e2528',
          950: '#13181a',
          DEFAULT: '#1e2528',
        },
        // Warm Off-White / Alabaster Backgrounds
        ivory: {
          50: '#fdfcf9',
          100: '#faf9f5',
          200: '#f4f1ea',
          300: '#eae4d7',
          400: '#ddd4c0',
          DEFAULT: '#faf9f5',
        },
        // Brand mappings (Logo-aligned green)
        navy: {
          DEFAULT: '#2d524f', // Brand Green matching logo
          dark: '#1e3835',
          light: '#3d6763',
          subtle: '#eff6f4',
        },
        saffron: {
          DEFAULT: '#c29b38',
          dark: '#9c781e',
          light: '#dfc488',
          soft: '#fbf8f0',
        },
        cream: '#faf9f5',
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
export default config;
