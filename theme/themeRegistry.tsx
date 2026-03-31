'use client'

import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import {themePallete} from './themePallete'

export default function ThemeRegistry({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider theme={themePallete}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}