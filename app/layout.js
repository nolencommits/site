import './globals.css'

export const metadata = {
  title: 'Tailored Solutions | Future-Proofing Schools',
  description: 'We collaborate with schools to solve challenges in safety, communication, and campus flow.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
              darkMode: "class",
              theme: {
                extend: {
                  "colors": {
                    "on-background": "#191c1e",
                    "surface-dim": "#d8dadc",
                    "surface-bright": "#f7f9fb",
                    "secondary-fixed": "#d4e4fa",
                    "tertiary-container": "#de8712",
                    "on-tertiary-fixed": "#2c1600",
                    "tertiary-fixed": "#ffdcbd",
                    "surface-container-lowest": "#ffffff",
                    "on-secondary-fixed-variant": "#39485a",
                    "inverse-surface": "#2d3133",
                    "surface-container-highest": "#e0e3e5",
                    "error-container": "#ffdad6",
                    "surface": "#f7f9fb",
                    "primary": "#006591",
                    "on-surface-variant": "#3e4850",
                    "on-error-container": "#93000a",
                    "secondary-fixed-dim": "#b9c8de",
                    "secondary-container": "#d2e1f7",
                    "surface-tint": "#006591",
                    "primary-container": "#0ea5e9",
                    "outline-variant": "#bec8d2",
                    "on-primary-fixed": "#001e2f",
                    "surface-container-low": "#f2f4f6",
                    "on-error": "#ffffff",
                    "inverse-on-surface": "#eff1f3",
                    "primary-fixed-dim": "#89ceff",
                    "primary-fixed": "#c9e6ff",
                    "on-tertiary-fixed-variant": "#693c00",
                    "on-primary-container": "#003751",
                    "inverse-primary": "#89ceff",
                    "tertiary": "#8a5100",
                    "tertiary-fixed-dim": "#ffb86e",
                    "on-primary": "#ffffff",
                    "error": "#ba1a1a",
                    "surface-container-high": "#e6e8ea",
                    "on-tertiary-container": "#4d2b00",
                    "on-secondary-container": "#556477",
                    "on-tertiary": "#ffffff",
                    "secondary": "#516072",
                    "on-primary-fixed-variant": "#004c6e",
                    "on-secondary-fixed": "#0d1c2d",
                    "background": "#f7f9fb",
                    "on-surface": "#191c1e",
                    "surface-container": "#eceef0",
                    "on-secondary": "#ffffff",
                    "outline": "#6e7881",
                    "surface-variant": "#e0e3e5"
                  },
                  "borderRadius": {
                    "DEFAULT": "1rem",
                    "lg": "2rem",
                    "xl": "3rem",
                    "full": "9999px"
                  },
                  "fontFamily": {
                    "headline": ["Manrope"],
                    "body": ["Manrope"],
                    "label": ["Manrope"]
                  }
                },
              },
            }
          `
        }} />
      </head>
      <body className="font-body text-on-surface selection:bg-primary-container/30 overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
