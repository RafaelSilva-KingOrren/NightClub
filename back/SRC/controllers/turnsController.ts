//Importamos las funciones request y response de la librería express (línea 8)
//Importamos los servicios de ./services para que nuestros controladores los utilicen (línea 9)
//Importamos la interface de ./interface que es nuestro constructor de usuarios (línea 10)
//Exportamos todas nuestras funciones de controladores para que los utilice el enrutado. (línea 15 en adelante)



import { Request, Response } from "express"
import {getUserService, createUserService, deleteUserService, getIdService, postLoginService, getAppointmentService, getIdAppointmentService, postNewAppointmentService, putAppointmentService} from "../services/userService" 
import IUser from "../interface/interface"


//Appoinments
    //Obtener el listado de todos los turnos de todos los usuarios.
 export const getAppointmentController = async (req:Request , res:Response) => {
    res.status(200).json({ message: `Obtener el listado de todos los turnos de todos los usuarios.`});
}
    //Obtener el detalle de un turno específico.
export const getIdAppointmentController = async (req:Request , res:Response) => {
    const userId = req.params.id;
    console.log(`ID recibido: ${userId}`);
    res.status(200).json({ message: `Obtener el detalle de un turno específico.`});
}
    //Agendar un nuevo turno.
export const postNewAppointmentController = async (req:Request , res:Response) => {
    res.status(200).json({ message: `Agendar un nuevo turno.`});
}
    //Cambiar el estatus de un turno a “cancelled”.
export const putAppointmentController = async (req:Request , res:Response) => {
    res.status(200).json({ message: `Cambiar el estatus de un turno a “cancelled”.`});
}