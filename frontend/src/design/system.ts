/**
 * 🎵 Spotikali Design System
 * Professional-grade design tokens that exceed Spotify's polish
 */

export const designSystem = {
  // 🎨 Authentic Spotify Color Palette - Enhanced with MORE animations
  colors: {
    // Official Spotify backgrounds
    bg: {
      primary: '#000000',      // Pure black - Spotify main
      secondary: '#121212',    // Spotify secondary
      elevated: '#181818',     // Spotify card background
      overlay: '#1f1f1f'      // Elevated surfaces
    },
    
    // Spotify text hierarchy
    content: {
      primary: '#ffffff',      // Pure white text
      secondary: '#b3b3b3',    // Spotify secondary text
      tertiary: '#6b7280',     // Muted text
      disabled: '#404040'      // Disabled state
    },
    
    // Spotify brand colors - Official green as primary
    brand: {
      primary: '#1db954',      // Official Spotify green
      secondary: '#1ed760',    // Hover state green
      gradient: 'linear-gradient(135deg, #1db954 0%, #1ed760 100%)',
      accent: '#ff6b35'        // Orange accent for highlights
    },
    
    // Enhanced semantic colors
    semantic: {
      success: '#1db954',      // Use Spotify green for success
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#1e3a8a'
    },
    
    // Interactive states with Spotify green
    interactive: {
      hover: 'rgba(29, 185, 84, 0.1)',     // Spotify green hover
      active: 'rgba(29, 185, 84, 0.2)',    // Spotify green active
      focus: 'rgba(29, 185, 84, 0.3)',     // Spotify green focus
      disabled: 'rgba(255, 255, 255, 0.05)'
    }
  },

  // 📐 Spacing Scale - Perfect mathematical rhythm
  spacing: {
    '0': '0px',
    '1': '4px',
    '2': '8px',
    '3': '12px',
    '4': '16px',
    '5': '20px',
    '6': '24px',
    '8': '32px',
    '10': '40px',
    '12': '48px',
    '16': '64px',
    '20': '80px',
    '24': '96px',
    '32': '128px'
  },

  // 🔤 Typography Scale - Clean hierarchy
  typography: {
    fonts: {
      ui: `'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`,
      display: `'Inter Display', 'Inter', system-ui, sans-serif`,
      mono: `'JetBrains Mono', 'Monaco', 'Consolas', monospace`
    },
    
    sizes: {
      '2xs': ['11px', '16px'],
      'xs': ['12px', '18px'],
      'sm': ['14px', '20px'],
      'base': ['16px', '24px'],
      'lg': ['18px', '28px'],
      'xl': ['20px', '30px'],
      '2xl': ['24px', '32px'],
      '3xl': ['32px', '40px']
    },
    
    weights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700
    }
  },

  // 🌊 ENHANCED Animation System - Ultra-smooth with MORE animations
  animation: {
    timing: {
      ultraFast: '100ms',      // Micro-interactions
      fast: '150ms',           // Hover states
      normal: '250ms',         // Standard transitions
      slow: '400ms',           // Complex animations
      slower: '600ms',         // Page transitions
      epic: '800ms'            // Hero animations
    },
    
    easing: {
      smooth: 'cubic-bezier(0.4, 0.0, 0.2, 1)',          // Material smooth
      spring: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',  // Spring bounce
      bounce: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',   // Playful bounce
      ease: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',       // Natural ease
      spotify: 'cubic-bezier(0.25, 0.1, 0.25, 1)',        // Spotify-like
      dramatic: 'cubic-bezier(0.19, 1, 0.22, 1)',         // Dramatic entrance
      elastic: 'cubic-bezier(0.68, -0.6, 0.32, 1.6)'      // Elastic effect
    },

    // Enhanced keyframes for rich animations
    keyframes: {
      fadeIn: `
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      `,
      slideUp: `
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      `,
      scaleIn: `
        from { transform: scale(0.9); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      `,
      glow: `
        0%, 100% { box-shadow: 0 0 20px rgba(29, 185, 84, 0.3); }
        50% { box-shadow: 0 0 30px rgba(29, 185, 84, 0.6); }
      `,
      pulse: `
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      `,
      float: `
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-6px); }
      `,
      shimmer: `
        0% { background-position: -200% 0; }
        100% { background-position: 200% 0; }
      `
    }
  },

  // 📏 Breakpoints - Mobile-first responsive
  breakpoints: {
    sm: '480px',    // Large phones
    md: '768px',    // Tablets
    lg: '1024px',   // Laptops
    xl: '1280px',   // Desktops
    '2xl': '1536px', // Large screens
    '3xl': '1920px'  // Ultra-wide
  },

  // 🎛️ Component Tokens
  components: {
    player: {
      height: {
        mobile: '80px',
        desktop: '90px'
      },
      padding: {
        mobile: '12px',
        desktop: '16px'
      }
    },
    
    button: {
      size: {
        sm: '32px',
        md: '40px',
        lg: '48px'
      },
      radius: '50%'
    },
    
    card: {
      radius: '12px',
      padding: '24px',
      shadow: '0 4px 24px rgba(0, 0, 0, 0.4)'
    }
  },

  // 🎭 Effects - Glassmorphism and depth
  effects: {
    blur: {
      sm: 'blur(8px)',
      md: 'blur(16px)',
      lg: 'blur(24px)'
    },
    
    shadow: {
      sm: '0 2px 8px rgba(0, 0, 0, 0.1)',
      md: '0 4px 24px rgba(0, 0, 0, 0.15)',
      lg: '0 8px 40px rgba(0, 0, 0, 0.2)',
      xl: '0 16px 64px rgba(0, 0, 0, 0.3)'
    },
    
    glow: {
      primary: '0 0 20px rgba(30, 215, 96, 0.4)',
      secondary: '0 0 20px rgba(139, 92, 246, 0.4)'
    }
  }
};

// 🎨 CSS Custom Properties for runtime theming
export const cssVariables = `
  :root {
    /* Colors */
    --bg-primary: ${designSystem.colors.bg.primary};
    --bg-secondary: ${designSystem.colors.bg.secondary};
    --bg-elevated: ${designSystem.colors.bg.elevated};
    --content-primary: ${designSystem.colors.content.primary};
    --content-secondary: ${designSystem.colors.content.secondary};
    --brand-primary: ${designSystem.colors.brand.primary};
    --brand-secondary: ${designSystem.colors.brand.secondary};
    
    /* Typography */
    --font-ui: ${designSystem.typography.fonts.ui};
    --font-display: ${designSystem.typography.fonts.display};
    
    /* Animation */
    --anim-fast: ${designSystem.animation.timing.fast};
    --anim-normal: ${designSystem.animation.timing.normal};
    --anim-slow: ${designSystem.animation.timing.slow};
    --ease-smooth: ${designSystem.animation.easing.smooth};
    --ease-spring: ${designSystem.animation.easing.spring};
  }
`;

export default designSystem;
