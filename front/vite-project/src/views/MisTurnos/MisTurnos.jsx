import { useEffect, useState } from "react"
import Styles from "./MisTurnos.module.css"
import Turno from "../../components/Turno/turno"
import axios from "axios"

export default function MisTurnos({userId}) {
    const [turnos, setTurnos] = useState([])

useEffect(() => {
    axios.get(`http://localhost:3000/users/${userId}`)
    .then(({data}) => {
        setTurnos(data.data.appointments)
    })
    .catch((error) => {
        console.log(error)
    })
}, [userId])

    return (
     <div className={Styles.contenedor}>
        <div className={Styles.contenedorH1}>
            <h1>Mis turnos</h1>
        </div>

        <div className={Styles.contenedorTurns}>  
            {
                turnos.length > 0 ? turnos.map( turno =>(
                    <Turno
                        key={turno.id}
                        id={turno.id}
                        date={turno.date}
                        time={turno.time}
                        status={turno.status}
                    />
                )) : (<h1>No tienes turnos</h1>)
            }
        </div>
     </div>

     
    )
}