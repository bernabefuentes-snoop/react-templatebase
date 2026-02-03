import type React from 'react'
import { Box } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import Header from '@/components/layouts/header'
import Navigation from '@/components/layouts/navigation'

interface Props {
   children: React.ReactNode
   className: string
   title: string
}

const Page = (props: Props) => {
   const { children, className, title } = props;
   const theme = useTheme();

   const classes = {
      main: {
         padding: `0 ${theme.spacing(3)} ${theme.spacing(1.5)} ${theme.spacing(1.5)}`  
      }
   }

   return (
      <Box className={`page page-${className}`}>
         <Header />
         <Navigation />
        
         <div>{title}</div>
      
         <Box component="main" className="main" sx={classes.main}>
            {children}
         </Box>
      </Box>
   );
}

export default Page;