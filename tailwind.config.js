module.exports = Object.assign({
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Geist', 'system-ui', 'sans-serif'],
                        display: ['Geist', 'system-ui', 'sans-serif'],
                        serif: ['Geist', 'system-ui', 'sans-serif'],
                    },
                    colors: {
                        // MyPocket9: cool neutral ink, soft amber accent, green for "voted"
                        stonecanvas: '#F2F4F7',
                        slatenavy: { 50: '#F3F5F9', 100: '#E5E9F1', 700: '#2C3754', 800: '#222B45', 900: '#18203A', 950: '#0F1528' },
                        champagne: { 50: '#FFF8EB', 100: '#FEEFD0', 200: '#FCDDA0', 300: '#F8C76B', 400: '#F2B04A', 500: '#E89B2C', 600: '#C97F16', 700: '#9C6110', 800: '#6E450D' },
                        brand: { 50: '#EEF2FF', 100: '#E0E7FF', 200: '#C7D2FE', 500: '#5470F0', 600: '#3B5BDB', 700: '#2F4AC0' },
                        sage: { 50: '#ECF7F1', 100: '#D2EEDF', 500: '#2E9E6A', 600: '#1F8A5A', 700: '#176C46' }
                    },
                    boxShadow: {
                        'soft': '0 4px 20px -4px rgba(24, 32, 58, 0.06), 0 1px 3px 0 rgba(24, 32, 58, 0.04)',
                        'elevated': '0 14px 34px -8px rgba(24, 32, 58, 0.11), 0 2px 6px -1px rgba(24, 32, 58, 0.05)',
                    }
                }
            }
        }, { content: ['./public/**/*.html'] });
