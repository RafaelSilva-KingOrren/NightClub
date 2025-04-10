//Importamos la interface de ./interface que es nuestro constructor de usuarios. y a su vez importamos su data transfer object (línea 5 y 6)
//Creamos en una constante el arreglo de usuarios vacío que es donde almacenaremos por ahora los usuarios a falta de una base de datos. (línea 8) y una constante para el conteo de ids (línea 10)   
//Exportamos nuestras funciones de servicios para su uso en ./controllers (línea 14 en adelante)

import { Icredential } from "../interface/interface";
import { ICredentialDto } from "../dto/credentialDtos";

let credentials: Icredential[] = [];

let id = 1;

//Credentials
    // Crear credencial
export const createCredentialService = async (username: string, password: string): Promise<number> => {
    const newCredential: Icredential = {
        id: id++,
        username,
        password
    };
    credentials.push(newCredential);
    return newCredential.id;
};

    // Verificar credencial (login)
export const verifyCredentialService = async (username: string, password: string): Promise<number | null> => {
    const cred = credentials.find(c => c.username === username && c.password === password);
    return cred ? cred.id : null;
};