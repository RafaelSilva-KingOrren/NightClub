//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 6 y 26)    
//Importamos los controladores de ./controllers para que el enrutado haga su trabajo con ellos (línea 7, 13 en adelante)
//Creamos una constante donde guardaremos nuestras rutas en este caso las rutas de usuarios "routerUser" y lo exportamos (línea 9 y 26)


import { Router } from "express";   
import { createUserController, getUserController, deleteUserController, getIdController, postLoginController } from "../controllers/userController";

const routerCredential: Router = Router();

//Credentials
    //Crear credencial
routerCredential.post("/credentials/register", createUserController);
    //Obtener la credential especificada
routerCredential.get("/credentials", getUserController);



export default routerCredential;