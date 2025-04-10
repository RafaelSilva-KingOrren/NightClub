//Importamos la interface de ./interface que es nuestro constructor de usuarios. y a su vez importamos su data transfer object (línea 5 y 6)
//Creamos en una constante el arreglo de usuarios vacío que es donde almacenaremos por ahora los usuarios a falta de una base de datos. (línea 8) y una constante para el conteo de ids (línea 10)   
//Exportamos nuestras funciones de servicios para su uso en ./controllers (línea 12 en adelante)

import {Iappointment} from "../interface/interface";
import ITurnDto from "../dto/turnDtos";

const turnos: Iappointment[] = []

let id: number = 1


//Obtener el listado de todos los turnos de todos los usuarios.
export const getAppointmentService = async (id:number)=> {
}
    //Obtener el detalle de un turno específico.
export const getIdAppointmentService = async (id:number)=> {
}
    //Agendar un nuevo turno.
export const postNewAppointmentService = async (id:number)=> {
}
    //Cambiar el estatus de un turno a “cancelled”.
export const putAppointmentService = async (id:number)=> {
}