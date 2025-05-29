import './App.css'
import Home from './views/Home/Home'
import MyTurns from './views/MisTurnos/MisTurnos'
import Register from './views/Register/Register'
import './index.css'
import Login from './views/Login/Login'
import { Route, Routes, useNavigate, useLocation} from 'react-router-dom'
import NavBar from './components/NavBar/Navbar'
import { useEffect, useState } from 'react'
import NotFound from './components/NotFound/NotFound'
import AgendarTurno from './views/AgendarTurno/AgendarTurno'

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isNotFound, setNotFound] = useState(false);
  const [user, setUser] = useState(null);
  const [dataFromBack, setDataFromBack] = useState(false);

  useEffect(() => {
    const validRoutes = ["/", "/myturns", "/register", "/login", "/agendarturno"];
    setNotFound(!validRoutes.includes(location.pathname.toLowerCase()));

    const userJSON = localStorage.getItem('user');
    const userData = JSON.parse(userJSON);
    
    if (userData) {
      setUser(userData.id);
    } else {
      setUser(null);
    }

    if (!userData) {
      if (!['/login', '/register'].includes(location.pathname.toLowerCase())) {
        navigate('/login');
      }
    } else {
      if (['/login', '/register'].includes(location.pathname.toLowerCase())) {
        navigate('/');
      }
    }
  }, [location.pathname, navigate]);

  return (
    <>
      {!user ? (
        <main>
          <Routes>
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Login />} />
          </Routes>
        </main>
      ) : (
        <>
          {!isNotFound && (
            <header>
              <NavBar setUser={setUser} setDataFromBack={setDataFromBack}/>
            </header>
          )}
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/myturns" element={<MyTurns userId={user} dataFromBack={{dataFromBack, setDataFromBack}} />} />
              <Route path="/agendarturno" element={<AgendarTurno setDataFromBack={setDataFromBack}/>} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </>
      )}
    </>
  );
}

export default App;

