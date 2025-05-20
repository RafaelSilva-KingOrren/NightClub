//Aqui se crean las rutas para los usuarios
//Se importa la herramienta Router de express y sus herramientas para tipado (línea 7)
//Se crea la constante userRouter como la herramienta Router encargada de las rutas (línea 9)
//Se importa el controlador de los usuarios (línea 8)
//Se crea la ruta principal de los usuarios (línea 11)

import { Request, Response, Router } from "express";
import { getUsersController, getUserByIdController, registerUserController, loginUserController } from "../controllers/userControllers";
import { UserRegisterDTO, UserLoginDTO } from "../dtos/UserDTO";
const userRouter: Router = Router();

userRouter.get("/", (req: Request, res: Response): Promise<void> => getUsersController(req, res));
userRouter.get("/:id", (req: Request<{ id:string }>, res: Response): Promise<void> => getUserByIdController(req, res));
userRouter.post("/register", (req: Request< unknown, unknown, UserRegisterDTO>, res: Response): Promise<void> => registerUserController(req, res));
userRouter.post("/login", (req: Request< unknown, unknown, UserLoginDTO>, res: Response): Promise<void> => loginUserController(req, res));


export default userRouter