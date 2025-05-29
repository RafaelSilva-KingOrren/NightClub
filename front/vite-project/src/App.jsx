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
  const [user, setUser] = useState(false);
  const [dataFromBack, setDataFromBack] = useState(false)

useEffect(() => {
  const validRoutes = ["/", "/MyTurns", "/Register", "/Login", "/agendarturno"];
  if (validRoutes.includes(location.pathname)) setNotFound(true);
  else setNotFound(false);

const userJSON = localStorage.getItem('user')
const user = JSON.parse(userJSON)
if(user) setUser(user.id)


   if(!user && location.pathname !== '/Login' && location.pathname !== '/Register') navigate('/Login');
   if(user && location.pathname === '/Login' || user && location.pathname === '/Register') navigate('/');

},[location.pathname, user, navigate]);

  return (
    <>
      {!user ?  (
        <main>
          <Routes>
                <Route path="/Register" element={<Register />} />
                <Route path="/Login"    element={<Login />}    />
          </Routes>
        </main>
      ) : (
        <>
          {!isNotFound && (
            <header>
              <span>LOGO</span>
              <NavBar setUser={setUser} setDataFromBack={setDataFromBack}/>
            </header>
          )}
          <main>
              <Routes>
                  <Route path=    "/"    element={<Home />}     />
                  <Route path="/MyTurns" element={<MyTurns userId={user} dataFromBack={{dataFromBack, setDataFromBack}} />}  />
                  <Route path="/AgendarTurno"    element={<AgendarTurno setDataFromBack={setDataFromBack}/>}   />
                  <Route path=   "*"     element={<NotFound />} />
              </Routes>
          </main>
        </>
      )}
    </>
  )
}

export default App

