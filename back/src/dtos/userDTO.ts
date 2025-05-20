export interface UserRegisterDTO {
    name: string;
    nDni: number;
    email: string;
    birthdate: Date;
    username: string;
    password: string;
}

export interface UserLoginDTO {
    username: string;
    password: string;
}

//dto para no devolver toda la informacion solo parte
export interface UserDTO{
    id: number;
    name: string;
    email: string;
}
