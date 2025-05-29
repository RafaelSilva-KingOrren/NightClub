import { useFormik } from "formik"
import Swal from "sweetalert2"
import axios from "axios"
import Styles from "./AgendarTurno.module.css"
import { dateTimeValidates } from "../../helpers/registerFormValidate"

export default function AgendarTurno({setDataFromBack}){

    const formik = useFormik({
        initialValues: {
            date: '',
            time: ''
        },
        validate: dateTimeValidates,
        onSubmit:(values) => {
            const userJSON = localStorage.getItem('user')
            const user = JSON.parse(userJSON)
            const schedule = {
                ...values,
                userId: user.id
            }
            axios.post("http://localhost:3000/appointments/schedule", schedule)
            .then((res) => {
                if(res.status === 201){
                    Swal.fire({
                        icon: 'success',
                        title: 'Fiesta agendada con éxito'
                    })
                }
                setDataFromBack(false)
            })
            .catch((error) => {
                Swal.fire({
                    icon: 'error',
                    title: 'Error al agendar la fiesta',
                    text: error.response.data.message || 'No se puede agendar en fines de semana'
                })
            })
        }
    })

    const showValidationInfo = () => {
        Swal.fire({
            icon: 'info',
            title: 'Información de horarios',
            html: `
                <div style="text-align: left">
                    <p>✓ Las reservas deben hacerse con al menos 24 horas de anticipación</p>
                    <p>✓ Solo se permiten reservas de lunes a viernes</p>
                    <p>✓ Horario disponible: 4:00 AM - 1:00 PM</p>
                </div>
            `
        });
    };

    return (
        <div className={Styles.container}>
            <h1 className={Styles.title} data-text="Agendar Fiesta">Agendar Fiesta</h1>
            <div className={Styles.infoSection}>
                <button type="button" className={Styles.infoButton} onClick={showValidationInfo}>
                    Ver horarios disponibles
                </button>
            </div>
            <form className={Styles.form} onSubmit={formik.handleSubmit}>
                <div className={Styles.formGroup}>
                    <label className={Styles.formLabel} htmlFor="date">Fecha:</label>
                    <input
                        className={`${Styles.formInput} ${formik.touched.date && formik.errors.date ? Styles.inputError : ''}`}
                        id="date"
                        name="date"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.date}
                    />
                    {formik.touched.date && formik.errors.date && (
                        <div className={Styles.errorMessage}>{formik.errors.date}</div>
                    )}
                </div>    
                <div className={Styles.formGroup}>
                    <label className={Styles.formLabel} htmlFor="time">Hora:</label>
                    <input
                        className={`${Styles.formInput} ${formik.touched.time && formik.errors.time ? Styles.inputError : ''}`}
                        id="time"
                        name="time"
                        type="time"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.time}
                    />
                    {formik.touched.time && formik.errors.time && (
                        <div className={Styles.errorMessage}>{formik.errors.time}</div>
                    )}
                </div>

                <button 
                    className={Styles.submitButton}
                    type="submit"
                    disabled={!formik.isValid || !formik.dirty}
                >
                    {!formik.dirty ? 'Selecciona fecha y hora' : 
                     !formik.isValid ? 'Corrige los errores' : 
                     'Agendar fiesta'}
                </button>
            </form>
        </div>
    );
}