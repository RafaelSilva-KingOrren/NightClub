import { Link } from 'react-router-dom';
import Styles from './MisTurnos.module.css';

export default function NoHayTurnos() {
    return (
        <div className={Styles.noAppointments}>
            <h2>No tienes fiestas programadas</h2>
            <p>¡Es momento de programar tu próxima fiesta! Haz click en el botón de abajo para comenzar.</p>
            <Link to="/agendarturno" className={Styles.scheduleButton}>
                Agendar Fiesta
            </Link>
        </div>
    );
}