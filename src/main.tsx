import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { OxygenTheme, OxygenUIThemeProvider } from '@wso2/oxygen-ui'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OxygenUIThemeProvider theme={OxygenTheme}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </OxygenUIThemeProvider>
  </StrictMode>,
)

if (import.meta.env.DEV) {
  // Development only: logs WCAG problems on screen to the browser console. See src/dev/a11y.ts.
  void import('./dev/a11y').then((m) => m.installA11yCheck())
}
