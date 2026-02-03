import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles'
import { CssBaseline } from "@mui/material";
import Routes from '@/routes/index'
import theme from '@/theme/muiTheme'

createRoot(document.getElementById('root')!).render(
   <StrictMode>
      <MuiThemeProvider theme={theme}>
         <CssBaseline />
         <Routes />
      </MuiThemeProvider>
   </StrictMode>,
)
