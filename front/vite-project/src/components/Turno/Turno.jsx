import Styles from '../../views/MisTurnos/MisTurnos.module.css'
import axios from "axios"
import Swal from 'sweetalert2'

export default function Turno({id, date, time, status, setDataFromBack, turnos}) {
    const handleCancel = () => {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "No podrás revertir esta acción",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, cancelar fiesta',
            cancelButtonText: 'No, mantener fiesta',
            reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {
                axios.put(`http://localhost:3000/appointments/cancel/${id}`)
                .then(() => { 
                    Swal.fire({
                        icon: 'success',
                        title: 'Fiesta Cancelada',
                        text: 'Tu fiesta ha sido cancelada exitosamente'
                    });
                    setDataFromBack(false);
                    const turnosMod = turnos.turnos.map(turno => {
                        if(turno.id === id){
                            turno.status = "cancelled";
                            return turno;
                        } 
                        return turno;                
                    });
                    turnos.setTurnos(turnosMod);
                })
                .catch(() => {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'No se pudo cancelar la fiesta, intenta de nuevo'
                    });
                });
            }
        });
    };

    // Formatear la fecha para mostrarla en español
    const formatDate = (dateString) => {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('es-ES', options);
    };

    // Formatear la hora para mostrarla en formato 12 horas
    const formatTime = (timeString) => {
        const [hours, minutes] = timeString.split(':');
        const date = new Date();
        date.setHours(hours);
        date.setMinutes(minutes);
        return date.toLocaleTimeString('es-ES', { 
            hour: '2-digit', 
            minute: '2-digit', 
            hour12: true 
        });
    };

    return (
        <div className={Styles.appointmentCard}>
            <div className={Styles.appointmentHeader}>
                <h3>Fiesta #{id}</h3>
                <span className={status === 'active' ? Styles.statusActive : Styles.statusInactive}>
                    {status === 'active' ? 'Confirmada' : 'Cancelada'}
                </span>
            </div>
            <div className={Styles.appointmentDetails}>
                <p>
                    <strong>Fecha:</strong>
                    <span>{formatDate(date)}</span>
                </p>
                <p>
                    <strong>Hora:</strong>
                    <span>{formatTime(time)}</span>
                </p>
            </div>
            {status === 'active' && (
                <button
                    className={Styles.cancelButton}
                    onClick={handleCancel}
                >
                    Cancelar Fiesta
                </button>
            )}
        </div>
    );
}