//Creamos una interface para la base de datos de usuarios, turnos y credenciales después se exporta para recibirlos en el Service.

export interface IUser {
    id: number;
    name: string;
    email: string;
    birthdate: string;
    nDni: string;
    credentialsId: string;
}

export interface Iappointment {
    id: number;
    date: string;
    time: string;
    userid: string;
    status: boolean
}

export interface Icredential {
    id: number;
    username: string;
    password: string;
}


