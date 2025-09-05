import { BrowserRouter as Router, Routes, Route,  } from 'react-router-dom';
import Navbar from './Component/pages/Navbar';
import Home from './Component/pages/HomePage';
import Login from './Component/pages/Login';
import Register from './Component/pages/RegisterPage';
import Dashboard from './Component/pages/Dashboard';


function App() {
  return (
    <Router>
      {/* Navbar appears on ALL pages */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Add other routes here */}
      </Routes>
    </Router>
  );
}

export default App;

