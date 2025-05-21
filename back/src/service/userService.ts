import { UserDTO, UserRegisterDTO } from "../dtos/UserDTO";
import { User } from "../entities/User.entity";
import { getCredentialService } from "./credentialService";
import { userModel } from "../config/data-source";
import { Credential } from "../entities/Credential.entity";



export const getUserService = async (): Promise<UserDTO[]> => {
    const users: User[] = await userModel.find()

    return users
}

export const getUserByIdService = async (id: number): Promise<UserDTO | undefined> => {
 const userFound: User | null = await userModel.findOne({
    where:{
        id: id
    },
    relations: ["credentials"]
 })
    if (!userFound) throw Error (`El usuario con id: ${id}, no existe o no fue encontrado`)
    return userFound
}

export const registerUserService = async (user: UserRegisterDTO): Promise<User> => {
    const credentialId: Credential = await getCredentialService(user.username, user.password)
    const newUser = userModel.create({
        name: user.name,
        email: user.email,
        birthdate: new Date (user.birthdate),
        nDni: user.nDni,
        credentials: credentialId
    })

    await userModel.save(newUser)
    return newUser
    
}