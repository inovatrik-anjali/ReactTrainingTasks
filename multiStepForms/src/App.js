
import './App.css';
import UserDashboard from './Pages/dashboard';
import Login from './Pages/login';
import Mainform from './Pages/mainform';
import SignUp from './Pages/signup';
import { Routes,Route} from 'react-router-dom';

function App() {
  return (
    <div>
      <Routes>
         <Route path="/login" element={<Login/>}/>
         <Route path="/signup" element={<SignUp />} />
         <Route path="/UserDashboard" element={<UserDashboard/>}/>
         <Route path="/Users" element={<Mainform/>}/>
         
      </Routes>
    
    </div>
  );
}

export default App;
