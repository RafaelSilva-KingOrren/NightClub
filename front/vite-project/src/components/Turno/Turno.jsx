import Styles from '../../views/MisTurnos/MisTurnos.module.css'

export default function Turno({id, date, time, status}) {


    return (
        <div className= {Styles.appointmentCard}>
            <div className= {Styles.appointmentHeader}>
                <h3>Turno #{id}</h3>
                <span className={status === 'Active' ? Styles.statusActive : Styles.statusInactive}>{status}</span>
            </div> 
            <div className= {Styles.appointmentDetails}>
                <p><strong>Fecha:</strong> <span>{date}</span></p>
                <p><strong>Hora:</strong> <span>{time}</span></p>
            </div>   
        </div>
    )
}