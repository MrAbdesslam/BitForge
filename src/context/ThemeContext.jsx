import { createContext, useState, useContext, useEffect } from 'react'

const ThemeContext = createContext()

// Define color palettes for light and dark themes
export const themes = {
  light: {
    // Background colors
    primaryBg: '#ffffff',
    secondaryBg: '#f8f9fa',
    cardBg: '#ffffff',
    
    // Text colors
    primaryText: '#1a1a1a',
    secondaryText: '#666',
    headingText: '#1a1a2e',
    
    // Accent colors
    accent: '#12ADE6',
    accentSecondary: '#0B57D0',
    
    // Border and shadow
    border: '#e0e0e0',
    shadow: 'rgba(0, 0, 0, 0.1)',
    shadowMedium: 'rgba(0, 0, 0, 0.15)',
    
    // Gradient overlays
    gradientOverlay: 'rgba(255, 255, 255, 0.8)',
  },
  dark: {
    // Background colors
    primaryBg: '#1a1a2e',
    secondaryBg: '#16213e',
    cardBg: '#0f1923',
    
    // Text colors
    primaryText: '#e4e4e7',
    secondaryText: '#a1a1aa',
    headingText: '#ffffff',
    
    // Accent colors (keeping same accent colors for consistency)
    accent: '#12ADE6',
    accentSecondary: '#0B57D0',
    
    // Border and shadow
    border: '#2d3748',
    shadow: 'rgba(0, 0, 0, 0.3)',
    shadowMedium: 'rgba(0, 0, 0, 0.5)',
    
    // Gradient overlays
    gradientOverlay: 'rgba(26, 26, 46, 0.8)',
  }
}

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('bitforge-theme')
    return saved === 'dark'
  })

  const toggleTheme = () => {
    setIsDark(prev => !prev)
  }

  useEffect(() => {
    localStorage.setItem('bitforge-theme', isDark ? 'dark' : 'light')
    // Update document background color for smooth transitions
    document.body.style.backgroundColor = isDark ? themes.dark.primaryBg : themes.light.primaryBg
    document.body.style.color = isDark ? themes.dark.primaryText : themes.light.primaryText
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease'
  }, [isDark])

  const theme = isDark ? themes.dark : themes.light

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
