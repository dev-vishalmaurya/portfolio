"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes"
import { type ThemeProviderProps } from "next-themes"

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider {...props}>
      <ThemeAttributeHandler>{children}</ThemeAttributeHandler>
    </NextThemesProvider>
  )
}

function ThemeAttributeHandler({ children }: { children: React.ReactNode }) {
  const { theme, resolvedTheme } = useTheme()

  React.useEffect(() => {
    // Only apply data-theme if it's one of our special variants
    const root = window.document.documentElement
    const currentTheme = theme || 'system'
    
    // If the theme is a special variant (not just light/dark/system)
    if (!['light', 'dark', 'system'].includes(currentTheme)) {
      root.setAttribute('data-theme', currentTheme)
    } else {
      root.removeAttribute('data-theme')
    }
  }, [theme])

  return <>{children}</>
}
