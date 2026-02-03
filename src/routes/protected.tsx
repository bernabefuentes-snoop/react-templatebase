import type React from 'react'
import { Navigate } from 'react-router-dom';

interface Props {
   element: React.ReactNode;
   isAuthenticated: boolean;
}

const RoutesProtected = (props: Props) => {
   const { element, isAuthenticated } = props;
   return isAuthenticated ? element : <Navigate to="/login" />;
};

export default RoutesProtected;