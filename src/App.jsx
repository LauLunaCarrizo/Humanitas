import { useState, useEffect } from 'react'
import Footer from './components/Footer/Footer'
import {  useLocation, useNavigate } from 'react-router-dom'
import Home from './pages/Home/Home'
import Nav from './components/Nav/Nav'


function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [access, setAccess] = useState(false);
  
  useEffect(() => {
   !access && navigate('/');
  }, [access]);
  
  return (
    <div style={{ fontFamily: "'Titillium Web', sans-serif" }}>
    <Nav />
    <Home />
   
    <Footer />
    </div>
  )
}

export default App
