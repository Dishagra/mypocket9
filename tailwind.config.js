module.exports = Object.assign({
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Mukta', 'system-ui', 'sans-serif'],
                        display: ['Mukta', 'system-ui', 'sans-serif'],
                        serif: ['"Rozha One"', 'Georgia', 'serif'],
                    },
                    colors: {
                        // MyPocket9 palette: indigo (neel), marigold (genda), mango-leaf green, paper
                        stonecanvas: '#F8F1E3',
                        slatenavy: { 50: '#EEF0F8', 100: '#DCE0F0', 700: '#2F3F86', 800: '#27357A', 900: '#22306B', 950: '#161F49' },
                        champagne: { 50: '#FFF7E8', 100: '#FDEBC8', 200: '#FAD891', 300: '#F7C46C', 400: '#F4B255', 500: '#F2A541', 600: '#D9861F', 700: '#A9631A', 800: '#7A4716' },
                        sage: { 50: '#EEF6F1', 100: '#D3E8DB', 500: '#3C8060', 600: '#2F6B4F', 700: '#24533D' },
                        sindoor: '#C8372D'
                    },
                    boxShadow: {
                        'soft': '0 4px 20px -4px rgba(34, 48, 107, 0.06), 0 1px 3px 0 rgba(34, 48, 107, 0.04)',
                        'elevated': '0 14px 34px -8px rgba(34, 48, 107, 0.11), 0 2px 6px -1px rgba(34, 48, 107, 0.05)',
                    }
                }
            }
        }, { content: ['./public/**/*.html'] });
