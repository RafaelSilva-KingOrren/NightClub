import { Link } from "react-router-dom"
import Styles from "./Home.module.css"

const Home  = () => {
    return (
        <div>
            <h1>Bienvenido</h1>
            <p> Te gustaría agendar tu fiesta? 
                <Link to="/agendarturno">  </Link>
            </p>         
        </div>
    )
}

export default Home;