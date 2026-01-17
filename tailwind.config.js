/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'neon-cyan': '#00fff2',
                'neon-green': '#39ff14',
                'neon-pink': '#ff00ff',
                'pitch-dark': '#051405', // Very dark green/black
                'card-dark': '#0a0a0a',
            },
            backgroundImage: {
                'grass-pattern': "radial-gradient(circle, #0a2e0a 1px, transparent 1px)",
            },
            boxShadow: {
                'neon-glow': '0 0 10px #39ff14, 0 0 20px #39ff14',
                'cyan-glow': '0 0 10px #00fff2, 0 0 20px #00fff2',
            }
        },
    },
    plugins: [],
}