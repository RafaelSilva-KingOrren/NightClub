import { credentialModel } from "../config/data-source";
import { EntityManager } from "typeorm";
import { Credential } from "../entities/Credential.entity";


const crypPass = async (text:string):Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hash = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hash));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex
}

export const checkUserExist = async (username: string): Promise<void> => {
    const usernameFound: Credential | null = await credentialModel.findOne({where: {username}})
    if(usernameFound) throw Error(`El usuario ${username} ya existe, intente con otro`)
}

export const checkUserCredentials = async (username:string, password:string): Promise<Credential> => {
    const credentialFound: Credential | null = await credentialModel.findOne({where: {username}})
    
    const cryptPassword = await crypPass(password)
    if(credentialFound?.password === cryptPassword) return credentialFound
    else throw Error("Las credenciales no son correctas")

} 

export const getCredentialService = async (entityManager: EntityManager,username: string, password: string):Promise<Credential> => {
    await checkUserExist(username)

    const cryptPassword = await crypPass(password)
    const newCredential =  entityManager.create(Credential,{
        username,
        password: cryptPassword
    })

    return await entityManager.save(newCredential)
    
}


