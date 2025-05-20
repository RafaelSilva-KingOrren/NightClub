import { ICredential } from "../interfaces/CredentialInterface"

const credentials: ICredential[] = []

let identificador:number = 1

const crypPass = async (text:string):Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hash = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hash));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex
}

const checkUserExist = (username:string):void => {
    const usernameFound: ICredential | undefined = credentials.find(credential => credential.username === username)
    if(usernameFound) throw Error("El usuario ya existe")
}

export const checkUserCredentials = async (username:string, password:string) => {
    const usernameFound: ICredential | undefined = credentials.find(credential => credential.username === username)
    const cryptPassword = await crypPass(password)
    return usernameFound?.password === cryptPassword ? usernameFound.id : undefined

} 

export const getCredentialService = async (username: string, password: string):Promise<number> => {
    checkUserExist(username)
    const cryptPassword = await crypPass(password)
    const credential: ICredential = {
        id: identificador,
        username: username,
        password: cryptPassword 
    }
    credentials.push(credential)
    identificador++
    return credential.id
}


