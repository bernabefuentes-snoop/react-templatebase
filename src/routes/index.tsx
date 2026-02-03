
import { BrowserRouter as Router, Route, Routes as Switch } from 'react-router-dom';

import RoutesProtected from './protected';

// Pages
import Dashboard from '@/pages/Dashboard';
import Login from '@/pages/Login';

const Routes = () => {

   return (
      <Router basename={'/'}>
         <Switch>
            <Route path={`/login`} element={<Login />} />
            <Route path={`/`} element={<RoutesProtected element={<Dashboard />} isAuthenticated={true} />} />
         </Switch>
      </Router>
   )
};

export default Routes;
