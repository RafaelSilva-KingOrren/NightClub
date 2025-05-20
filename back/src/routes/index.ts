//Aquí se crean todas las rutas principales de la app o server
//Se importa la herramienta Router de express (línea 8)
//Se importa la primera ruta (userRouter) de userRouter.ts (línea 9) 
//Se crea la constante router donde se van a agregar todas las rutas (línea 13)
//Y se comienzan agregar las rutas al router (línea 15)



import { Router } from "express";
import userRouter from "./userRouter";
import appointmentsRouter from "./appointmentsRouter";


const router: Router = Router();    

router.use("/users", userRouter);
router.use("/appointments", appointmentsRouter);


export default router