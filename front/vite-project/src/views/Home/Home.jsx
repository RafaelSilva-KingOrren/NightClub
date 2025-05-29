import { Link } from "react-router-dom"
import Styles from "./Home.module.css"

const Home = () => {
    return (
        <div className={Styles.container}>
            <div className={Styles.content}>
                <h1 className={Styles.title}>Bienvenido a ClubKing</h1>
                <div className={Styles.actionSection}>
                    <p className={Styles.welcomeText}>
                        ¿Te gustaría agendar tu fiesta?
                    </p>
                    <Link to="/agendarturno" className={Styles.actionButton}>
                        Agendar ahora
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Home;