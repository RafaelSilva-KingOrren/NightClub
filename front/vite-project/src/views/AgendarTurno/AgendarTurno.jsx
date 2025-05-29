import { useFormik } from "formik"
import Swal from "sweetalert2"
import axios from "axios"
import Styles from "./AgendarTurno.module.css"
import { dateTimeValidates } from "../../helpers/registerFormValidate"

export default function AgendarTurno(setDataFromBack){

    const formik = useFormik({
        initialValues: {
            date: '',
            time: ''
        },
        initialErrors: {
            date: 'se requiere la fecha',
            time: 'se requiere la hora'
        },
        validate: dateTimeValidates,
        onSubmit:(values) => {

            const userJSON = localStorage.getItem('user')
            const user = JSON.parse(userJSON)
            const schedule ={
                ...values,
                userId: user.id
            }
            axios.post("http://localhost:3000/appointments/schedule", schedule)
            .then((res) => {
                if(res.status === 201){
                    Swal.fire({
                        icon: 'success',
                        title: 'Fiesta agendada con exito'
                    })
                }
                setDataFromBack(false)
            })
            .catch((error) => {
                Swal.fire({
                    icon: 'error',
                    title: `${error.response.data.error}`,
                    text: 'Error al agendar la fiesta',
                })
            })
        }
    })

    return (
        <div>
            <h1>Agendar turno</h1>
            <form onSubmit={formik.handleSubmit}>
                <div>
                    <label htmlFor="date"> Fecha: </label>
                    <input
                        id="date"
                        name="date"
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.date}
                    />
                </div>    
                <div>
                    <label htmlFor="time"> Hora: </label>
                    <input
                        id="time"
                        name="time"
                        type="time"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.time}
                    />
                </div>

                <button 
                type="submit"
                disabled={Object.keys(formik.errors).length > 0}
                >
                    Agendar turno
                </button>
                </form>
                </div>


    );

}