import { Link, useNavigate } from "react-router-dom"
import Styles from "./Navbar.module.css"
import Swal from "sweetalert2"

const  NavBar = ({setUser, setDataFromBack}) =>{
    const navigate = useNavigate()
    const handleLogout = () => {
        localStorage.removeItem('user')
        localStorage.removeItem('appointments')
        Swal.fire({
            icon: 'warning',
            title: 'Sesión cerrada',
        });
        setUser(false)
        setDataFromBack(false)
        navigate('/Login')
    }
    return (
        <> 
        <div className={Styles.navBarContenedor}> 
            <nav className={Styles.navBar}>
                <ul>
                    <li> <Link to="/"> Home </Link> </li>
                    <li> <Link to="/AgendarTurno"> Agendar turno </Link> </li>
                    <li> <Link to="/MyTurns"> Mis turnos </Link> </li>
                    <li> <Link to="/Register"> Registro </Link> </li>
                    <li> <Link to="/Login"> Iniciar sesión </Link> </li>
                    <li onClick={handleLogout}> Cerrar sesión</li>
                </ul>
            </nav>
        </div>    
        </>
    )
}

export default NavBar