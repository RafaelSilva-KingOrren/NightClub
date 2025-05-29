import Styles from '../../views/MisTurnos/MisTurnos.module.css'
import axios from "axios"
import Swal from 'sweetalert2'

export default function Turno({id, date, time, status, setDataFromBack, turnos}) {

    const handleCancel = () => {
        axios.put(`http://localhost:3000/appointments/cancel/${id}`)
        .then(() => { 
            Swal.fire({
                icon: 'warning',
                color: 'red',
                title: 'Turno cancelado con éxito, puedes agendar un nuevo turno en la sección de agendar turno',
                 })
                 setDataFromBack(false)
                 const turnosMod = turnos.turnos.map(turno => {
                     if(turno.id === id){
                         turno.status = "Cancelado"
                         return turno
                     } return turno                
             })
             turnos.setTurnos(turnosMod)
        })
        .catch(() => {
            Swal.fire({
                icon: 'error',
                color: 'red',
                title: 'Error al cancelar el turno, intente de nuevo',
                 });
        })
    }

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
            <button
                className= {`${Styles.cancelButton} ${status === "cancelado" ? Styles.disabled : ""}`}
                onClick={handleCancel}
                disable={status === "cancelado"}
                >
                Cancelar

            </button>

        </div>
    )
}