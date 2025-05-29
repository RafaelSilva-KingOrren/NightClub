import { NavLink } from "react-router-dom"
import styles from "./Navbar.module.css"
import Swal from "sweetalert2"

const NavBar = ({setUser, setDataFromBack}) => {
    const handleLogout = () => {
        localStorage.removeItem('user')
        localStorage.removeItem('appointments')
        Swal.fire({
            icon: 'warning',
            title: 'Sesión cerrada',
        });
        setUser(null)
        setDataFromBack(false)
    }

    const isAuthenticated = !!localStorage.getItem('user')

    return (
        <div className={styles.navBarContenedor}> 
            <div className={styles.navBarWrapper}>
                <nav className={styles.navBar}>
                    <ul>
                        <li>
                            <NavLink 
                                to="/" 
                                className={({ isActive }) => 
                                    isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                                }
                            >
                                Home
                            </NavLink>
                        </li>
                        {isAuthenticated ? (
                            <>
                                <li>
                                    <NavLink 
                                        to="/agendarturno"
                                        className={({ isActive }) => 
                                            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                                        }
                                    >
                                        Agendar fiesta
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to="/myturns"
                                        className={({ isActive }) => 
                                            isActive ? `${styles.navLink} ${styles.active}` : styles.navLink
                                        }
                                    >
                                        Fiestas programadas
                                    </NavLink>
                                </li>
                                <li>
                                    <button onClick={handleLogout} className={styles.logoutButton}>
                                        Cerrar sesión
                                    </button>
                                </li>
                            </>
                        ) : (
                            <>
                                <li> <NavLink to="/Register"> Registro </NavLink> </li>
                                <li> <NavLink to="/Login"> Iniciar sesión </NavLink> </li>
                            </>
                        )}
                    </ul>
                </nav>
            </div>
        </div>    
    )
}

export default NavBar