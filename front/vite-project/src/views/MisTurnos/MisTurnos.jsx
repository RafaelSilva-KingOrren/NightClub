import { useEffect, useState } from "react"
import Styles from "./MisTurnos.module.css"
import Turno from "../../components/Turno/turno"
import axios from "axios"
import NoHayTurnos from "./NoHayTurnos"

export default function MisTurnos({userId, dataFromBack}) {
    const [turnos, setTurnos] = useState([])  

useEffect(() => {
    if(!dataFromBack.dataFromBack) {
    axios.get(`http://localhost:3000/users/${userId}`)
    .then(({data}) => {
        localStorage.setItem('appointments', JSON.stringify(data.data.appointments))
        setTurnos(JSON.parse(localStorage.getItem('appointments')))
        dataFromBack.setDataFromBack(true)
    })
    .catch((error) => {
        console.log(error)
    })
}else {
    setTurnos(JSON.parse(localStorage.getItem('appointments')))
}
// eslint-disable-next-line react-hooks/exhaustive-deps
}, [userId])

    return (
     <div className={Styles.contenedor}>
        <div className={Styles.contenedorH1}>
            <h1>Fiestas programadas</h1>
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
                        setDataFromBack={dataFromBack.setDataFromBack}
                        turnos={{turnos,setTurnos}}
                    />
                )) : (<NoHayTurnos/>)
            }
        </div>
     </div>

     
    )
}