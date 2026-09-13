import type { Config } from "tailwindcss";
import { heroui } from "@heroui/react";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
            },
            fontFamily: {
                sans: ["var(--font-inter)"],
                mono: ["var(--font-inter)"],
            },
            animation: {
                "border-beam": "border-beam calc(var(--duration)*1s) infinite linear",
                marquee: "marquee var(--duration) linear infinite",
                "gradient-text": "gradient-text var(--duration) infinite linear",
                "float": "float 6s ease-in-out infinite",
            },
            keyframes: {
                "float": {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-20px)" },
                },
                "border-beam": {
                    "100%": {
                        "offset-distance": "100%",
                    },
                },
                marquee: {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(calc(-100% - var(--gap)))" },
                },
                "gradient-text": {
                    "0%, 100%": {
                        "background-size": "300% 100%",
                        "background-position": "left center",
                    },
                    "50%": {
                        "background-size": "300% 100%",
                        "background-position": "right center",
                    },
                },
            },
        },
    },
    darkMode: "class",
    plugins: [
        require("@tailwindcss/typography"),
        heroui({
            themes: {
                light: {
                    colors: {
                        primary: {
                            DEFAULT: "#FFD13A",
                            foreground: "#000000",
                        },
                    },
                },
                dark: {
                    colors: {
                        primary: {
                            DEFAULT: "#FFD13A",
                            foreground: "#000000",
                        },
                    },
                },
            },
        }),
    ],
};
export default config;
