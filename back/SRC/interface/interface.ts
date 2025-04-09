//Creamos una interace para la base de datos de usuarios y se exporta para recibirlos en el Service. (línea 3 y 11)

interface IUser {
    id: number;
    name: string;
    email: string;
    password: string;
    cita: boolean;
}

export default IUser;
