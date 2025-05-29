import { UserDTO, UserLoginDTO, UserRegisterDTO } from "../dtos/UserDTO";
import { User } from "../entities/User.entity";
import { checkUserCredentials, getCredentialService } from "./credentialService";
import { AppDataSource, userModel } from "../config/data-source";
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
    relations: ["appointments"]
 })
    if (!userFound) throw Error (`El usuario con id: ${id}, no existe o no fue encontrado`)
    return userFound
}

export const registerUserService = async (user: UserRegisterDTO): Promise<User> => {
   // Check if nDni already exists
   const existingUser = await userModel.findOne({ where: { nDni: user.nDni } });
   if (existingUser) {
       throw new Error(`El DNI ${user.nDni} ya está registrado en el sistema`);
   }

   const resultadoTransacción = await AppDataSource.transaction(async (entityManager) => {
        const credentialId: Credential = await getCredentialService(entityManager, user.username, user.password)
        const newUser = entityManager.create(User,{
            name: user.name,
            email: user.email,
            birthdate: new Date (user.birthdate),
            nDni: user.nDni,
            credentials: credentialId
        })
          await entityManager.save(newUser)
          return newUser
    })

    return resultadoTransacción
}


export const loginUserService = async (userCredentials: UserLoginDTO): Promise<User|null> => {
   const credential: Credential = await checkUserCredentials(userCredentials.username, userCredentials.password)
   const userFound: User | null = await userModel.findOne({where: {credentials: {id: credential.id}}})
    return userFound
}