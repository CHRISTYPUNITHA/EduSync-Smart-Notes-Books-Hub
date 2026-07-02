// src/design/DesignSystem.js
export const DesignSystem = {
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    xxl: "3rem",
  },
  typography: {
    body: "0.875rem",
    lead: "1rem",
    heading: "1.125rem",
    display: "1.5rem",
    displayLarge: "2rem",
  },
  colors: {
    primary: {
      main: "#3b82f6",
      light: "#93c5fd",
      dark: "#1d4ed8",
      contrast: "#ffffff",
    },
    secondary: {
      main: "#64748b",
      light: "#e2e8f0",
      dark: "#475569",
    },
    background: "#ffffff",
    surface: "#f8fafc",
    border: "#e2e8f0",
    text: {
      primary: "#1e293b",
      secondary: "#64748b",
      disabled: "#94a3b8",
    },
    status: {
      success: "#10b981",
      warning: "#f59e0b",
      error: "#ef4444",
      info: "#3b82f6",
    },
  },
  shadows: {
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
  },
  transitions: {
    fast: "100ms cubic-bezier(0.4, 0, 0.2, 1)",
    medium: "250ms cubic-bezier(0.4, 0, 0.2, 1)",
    slow: "400ms cubic-bezier(0.4, 0, 0.2, 1)",
    spring: "500ms cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  radii: {
    sm: "0.125rem",
    md: "0.25rem",
    lg: "0.5rem",
    xl: "0.75rem",
    full: "9999px",
  },
  sizes: {
    input: {
      height: "2.5rem",
      padding: "0.75rem",
    },
    button: {
      height: "2.5rem",
      padding: "0.5rem 1rem",
    },
    icon: {
      small: "1rem",
      medium: "1.5rem",
      large: "2rem",
    },
  },
  zIndex: {
    appBar: 1100,
    drawer: 1200,
    modal: 1300,
    snackbar: 1400,
    tooltip: 1500,
  },
};

export const responsive = {
  mobile: "@media (maxWidth: 767px)",
  tablet: "@media (minWidth: 768px) and (maxWidth: 1023px)",
  desktop: "@media (minWidth: 1024px)",
};

// Keyframes for animations
export const keyframes = {
  skeletonShimmer: `
    @keyframes skeletonShimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
  `,
  fadeIn: `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `,
};
