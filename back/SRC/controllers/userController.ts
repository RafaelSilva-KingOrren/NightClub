//Importamos las funciones request y response de la librería express (línea 8)
//Importamos los servicios de ./services para que nuestros controladores los utilicen (línea 9)
//Importamos la interface de ./interface que es nuestro constructor de usuarios (línea 10)
//Exportamos todas nuestras funciones de controladores para que los utilice el enrutado. (línea 15 en adelante)



import { Request, Response } from "express"
import {getUserService, createUserService, deleteUserService, getIdService, postLoginService, getAppointmentService, getIdAppointmentService, postNewAppointmentService, putAppointmentService} from "../services/userService" 
import IUser from "../interface/interface"


//Users
    //Registro de un nuevo usuario.
export const createUserController = async (req:Request , res:Response) => {
    const {name, email, password, cita} = req.body;
    const newUser: IUser = await createUserService({name, email, password, cita});
    res.status(201).json(newUser);
}
    //Obtener el listado de todos los usuarios.
export const getUserController = async (req:Request , res:Response) => {
    const allUsers = await getUserService();
    res.status(200).json(allUsers);

}
    //Obtener el detalle de un usuario específico.
export const getIdController = async (req:Request , res:Response) => {
    const userId = req.params.id;
    console.log(`ID recibido: ${userId}`);
    res.status(200).json({ message: `Obtener el detalle de un usuario específico.`});
}
    //Login del usuario a la aplicación.
export const postLoginController = async (req:Request , res:Response) => {
        res.status(200).json({ message: `Login del usuario a la aplicación.`});
}
    //Borrar usuario
export const deleteUserController = async (req:Request , res:Response) => {
    const id = parseInt(req.params.id);
    const result = await deleteUserService(id);
    if (typeof result === "string") {
        res.status(404).json({ message: result });
    } else {
        res.status(200).json({ message: "Usuario eliminado", usuarios: result });
    }

}
    





