import { createTheme } from '@mui/material/styles';

const defaultTheme = createTheme({
   palette: {
      primary: {
         main: '#D9261C',
         light: '#e05149',
         dark: '#971a13',
         contrastText: '#fff',
      },
      secondary: {
         main: '#42B5AE',
         light: '#67c3be',
         dark: '#2e7e79',
         contrastText: '#fff',
      },
      text: {
         primary: '#222528',
         secondary: '#464d53',
         disabled: '#c6ccd3'
      },
      background: {
         default: '#ffffff',
         paper: '#ffffff'
      },
      divider: '#e1e4e7',
      grey: {
         900: '#17191c',
         800: '#222528',
         700: '#464d53',
         600: '#656e77',
         500: '#919eab',
         400: '#a7b1bb',
         300: '#c6ccd3',
         200: '#e1e4e7',
         100: '#f2f3f4'
      }
   },
   shape: {
      borderRadius: 16
   },
});

const theme = createTheme({
   components: {
      MuiButton: {
         styleOverrides: {
            root: {
               fontWeight: '700',
               textTransform: 'unset',
            },
         },
      },
   },
   palette: defaultTheme.palette,
   typography: defaultTheme.typography
});

export default theme;