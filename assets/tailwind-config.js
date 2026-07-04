/**
 * AI Mastery — Shared Tailwind CSS Configuration
 * Extracted from all HTML files. Load AFTER the Tailwind CDN script.
 * Include via: <script src="assets/tailwind-config.js"></script>
 */
tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary":                    "var(--primary-color, #0058bc)",
                "secondary":                  "var(--secondary-color, #6d36d4)",
                "primary-container":          "var(--primary-color, #0070eb)",
                "secondary-container":        "var(--secondary-color, #8654ef)",
                "surface-tint":               "var(--primary-color, #005bc1)",
                "tertiary-fixed":             "#dee3eb",
                "outline-variant":            "#c1c6d7",
                "on-tertiary":                "#ffffff",
                "on-secondary-container":     "#fffbff",
                "inverse-surface":            "#303032",
                "on-secondary":               "#ffffff",
                "primary-fixed":              "#d8e2ff",
                "primary-fixed-dim":          "#adc6ff",
                "surface":                    "#fcf8fb",
                "on-tertiary-fixed":          "#161c22",
                "on-secondary-fixed":         "#24005b",
                "on-error-container":         "#93000a",
                "tertiary":                   "#575c63",
                "surface-bright":             "#fcf8fb",
                "on-tertiary-container":      "#fdfcff",
                "inverse-on-surface":         "#f3f0f2",
                "on-surface-variant":         "#414755",
                "surface-dim":               "#dcd9dc",
                "on-tertiary-fixed-variant":  "#42474e",
                "surface-container":          "#f0edef",
                "surface-container-lowest":   "#ffffff",
                "secondary-fixed":            "#eaddff",
                "tertiary-fixed-dim":         "#c2c7cf",
                "surface-container-high":     "#eae7ea",
                "on-primary-fixed":           "#001a41",
                "on-error":                   "#ffffff",
                "surface-container-low":      "#f6f3f5",
                "inverse-primary":            "#adc6ff",
                "secondary-fixed-dim":        "#d1bcff",
                "on-surface":                 "#1b1b1d",
                "on-primary-fixed-variant":   "#004493",
                "on-background":              "#1b1b1d",
                "on-primary-container":       "#fefcff",
                "tertiary-container":         "#6f757c",
                "on-primary":                 "#ffffff",
                "surface-container-highest":  "#e4e2e4",
                "error":                      "#ba1a1a",
                "on-secondary-fixed-variant": "#5714be",
                "surface-variant":            "#e4e2e4",
                "error-container":            "#ffdad6",
                "background":                 "#fcf8fb",
                "outline":                    "#717786"
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                lg:      "0.5rem",
                xl:      "0.75rem",
                full:    "9999px"
            },
            spacing: {
                "xs":            "4px",
                "base":          "8px",
                "sm":            "12px",
                "md":            "24px",
                "lg":            "48px",
                "xl":            "80px",
                "gutter":        "24px",
                "container-max": "1280px"
            },
            fontFamily: {
                "heading":          ["Inter"],
                "subheading":       ["Inter"],
                "display-lg":       ["Inter"],
                "display-lg-mobile":["Inter"],
                "headline-lg":      ["Inter"],
                "headline-xl":      ["Inter"],
                "body-md":          ["Inter"],
                "body-lg":          ["Inter"],
                "label-md":         ["Inter"],
                "caption":          ["Inter"]
            },
            fontSize: {
                "subheading":        ["14px", { lineHeight: "20px", letterSpacing: "0.1em",  fontWeight: "500" }],
                "display-lg-mobile": ["40px", { lineHeight: "48px", letterSpacing: "-0.02em", fontWeight: "700" }],
                "headline-lg":       ["32px", { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "600" }],
                "headline-xl":       ["40px", { lineHeight: "48px", letterSpacing: "-0.01em", fontWeight: "600" }],
                "display-lg":        ["64px", { lineHeight: "72px", letterSpacing: "-0.02em", fontWeight: "700" }],
                "body-md":           ["16px", { lineHeight: "24px", letterSpacing: "0",       fontWeight: "400" }],
                "label-md":          ["14px", { lineHeight: "20px", letterSpacing: "0.01em",  fontWeight: "500" }],
                "body-lg":           ["18px", { lineHeight: "28px", letterSpacing: "0",       fontWeight: "400" }],
                "caption":           ["12px", { lineHeight: "16px", letterSpacing: "0",       fontWeight: "400" }]
            }
        }
    }
};
