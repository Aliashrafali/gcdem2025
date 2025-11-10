import defaultTheme from "tailwindcss/defaultTheme";
import forms from "@tailwindcss/forms";

const {
	default: flattenColorPalette,
  } = require("tailwindcss/lib/util/flattenColorPalette");

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
        "./vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php",
        "./storage/framework/views/*.php",
        // "./resources/views/**/*.blade.php",
        // "./resources/js/**/*.jsx",

		"./resources/**/*.{js,jsx,ts,tsx}",
		"./resources/views/**/*.blade.php",
		"./resources/js/**/*.{js,jsx,ts,tsx}",
    ],

    theme: {
    	extend: {
    		fontFamily: {
    			sans: ["Figtree", ...defaultTheme.fontFamily.sans]
    		},
			animation: {
				zoom: "zoom 2s infinite alternate",
			  },
			  keyframes: {
				zoom: {
				  "0%": { transform: "scale(1)" },
				  "100%": { transform: "scale(1.2)" },
				},
			  },
    		colors: {
    			'regal-blue': '#122A4C',
    			'regal-gray': '#696665',
    			'regal-lgray': '#E7E7E7',
    			'regal-boxgray': '#F5F7F9',
    			'card-blue': '#0086C0',
    			'brd-gray': '#D9D9D9',
				'brd-green': '#0364D6',

				emerald: {
					50: '#e5f7f0',   // Lightest
					100: '#ccf0e2',
					200: '#99e1c5',
					300: '#66d1a8',
					400: '#33c18b',
					500: '#02845A',   // Base
					600: '#027650',
					700: '#026947',
					800: '#01593d',
					900: '#014b34',   // Darkest
				  },

				  yellow: "#FBB631",

    			primary: {
    				DEFAULT: 'hsl(var(--primary))',
    				foreground: 'hsl(var(--primary-foreground))'
    			},
    			yellow: '#ffc824',
    			background: 'hsl(var(--background))',
    			foreground: 'hsl(var(--foreground))',
    			card: {
    				DEFAULT: 'hsl(var(--card))',
    				foreground: 'hsl(var(--card-foreground))'
    			},
    			popover: {
    				DEFAULT: 'hsl(var(--popover))',
    				foreground: 'hsl(var(--popover-foreground))'
    			},
    			secondary: {
    				DEFAULT: 'hsl(var(--secondary))',
    				foreground: 'hsl(var(--secondary-foreground))'
    			},
    			muted: {
    				DEFAULT: 'hsl(var(--muted))',
    				foreground: 'hsl(var(--muted-foreground))'
    			},
    			accent: {
    				DEFAULT: 'hsl(var(--accent))',
    				foreground: 'hsl(var(--accent-foreground))'
    			},
    			destructive: {
    				DEFAULT: 'hsl(var(--destructive))',
    				foreground: 'hsl(var(--destructive-foreground))'
    			},
    			border: 'hsl(var(--border))',
    			input: 'hsl(var(--input))',
    			ring: 'hsl(var(--ring))',
    			chart: {
    				'1': 'hsl(var(--chart-1))',
    				'2': 'hsl(var(--chart-2))',
    				'3': 'hsl(var(--chart-3))',
    				'4': 'hsl(var(--chart-4))',
    				'5': 'hsl(var(--chart-5))'
    			},
    			sidebar: {
    				DEFAULT: 'hsl(var(--sidebar-background))',
    				foreground: 'hsl(var(--sidebar-foreground))',
    				primary: 'hsl(var(--sidebar-primary))',
    				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
    				accent: 'hsl(var(--sidebar-accent))',
    				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
    				border: 'hsl(var(--sidebar-border))',
    				ring: 'hsl(var(--sidebar-ring))',
    				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
    				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))'
    			}
    		},
    		borderRadius: {
    			lg: 'var(--radius)',
    			md: 'calc(var(--radius) - 2px)',
    			sm: 'calc(var(--radius) - 4px)'
    		},

			screens: {
				sm: '640px',
				md: '768px',
				lg: '1024px',
				xl: '1280px',
			  },
    	}
    },

    plugins: [forms, require("tailwindcss-animate"),addVariablesForColors],
};


// This plugin adds each Tailwind color as a global CSS variable, e.g. var(--gray-200).
function addVariablesForColors({ addBase, theme }) {
	let allColors = flattenColorPalette(theme("colors"));
	let newVars = Object.fromEntries(
	  Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
	);
   
	addBase({
	  ":root": newVars,
	});
  }