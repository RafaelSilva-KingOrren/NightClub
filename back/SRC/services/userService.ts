//Importamos la interface de ./interface que es nuestro constructor de usuarios. y a su vez importamos su data transfer object (línea 5 y 6)
//Creamos en una constante el arreglo de usuarios vacío que es donde almacenaremos por ahora los usuarios a falta de una base de datos. (línea 8) y una constante para el conteo de ids (línea 10)   
//Exportamos nuestros funciones de servicios para su uso en ./controllers (línea 14 en adelante)

import IUser from "../interface/interface";
import IUserDto from "../dto/userDto";

const usuarios: IUser[] = []

let id: number = 1

//Users
    //Registro de un nuevo usuario.
export const createUserService = async ( userData : IUserDto): Promise<IUser> => {
    const newUser: IUser = {
        id: id++,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        cita: userData.cita
    }
    usuarios.push(newUser)
    return newUser
}
    //Obtener el listado de todos los usuarios.
export const getUserService = async (): Promise<IUser[]> => {
    return usuarios;

}
    //Obtener el detalle de un usuario específico.
export const getIdService = async (): Promise<string> => {
    return "Obtener el detalle de un usuario específico.";
}
    //Login del usuario a la aplicación.
export const postLoginService = async (): Promise<string> => {
    return "Obtener el detalle de un usuario específico.";
}
export const deleteUserService = async (id:number): Promise<IUser[] | string> => {
    const index = usuarios.findIndex(user => user.id === id)
    if (index === -1) {
        usuarios.splice(index, 1);
        return usuarios;
    }else{
    usuarios.splice(index, 1)
    return "Usuario no encontrado";
    }
}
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
