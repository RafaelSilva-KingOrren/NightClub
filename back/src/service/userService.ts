import { UserDTO, UserRegisterDTO } from "../dtos/UserDTO";
import { IUser } from "../interfaces/UserInterface";
import { getCredentialService } from "./credentialService";

const users: IUser[] = []

let identificador: number = 1

export const getUserService = async (): Promise<UserDTO[]> => {
    return users.map( user => {
        return {
            id: user.id,
            name: user.name,
            email: user.email
        }
    })
}

export const getUserByIdService = async (id: number): Promise<UserDTO | undefined> => {
    const userFound = users.find(user => user.id === id)
    if (!userFound) throw Error (`El usuario con id: ${id}, no existe o no fue encontrado`)
    return userFound
}

export const registerUserService = async (user: UserRegisterDTO) => {
    const credentialId: number = await getCredentialService(user.username, user.password)
    const newUser: IUser = {
        id: identificador++,
        name: user.name,
        email: user.email,
        birthdate: new Date (user.birthdate),
        nDni: user.nDni,
        credentialId: credentialId
    }
    users.push(newUser)
    return newUser
}