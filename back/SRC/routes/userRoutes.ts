//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 6 y 26)    
//Importamos los controladores de ./controllers para que el enrutado haga su trabajo con ellos (línea 7, 13 en adelante)
//Creamos una constante donde guardaremos nuestras rutas en este caso las rutas de usuarios "routerUser" y lo exportamos (línea 9 y 26)


import { Router } from "express";   
import { createUserController, getUserController, deleteUserController, getIdController, postLoginController } from "../controllers/userController";

const routerUser: Router = Router();

//Users
    //Registro de un nuevo usuario.
routerUser.post("/users/register", createUserController);
    //Obtener el listado de todos los usuarios.
routerUser.get("/users", getUserController);
    //Obtener el detalle de un usuario específico.
routerUser.get("/user/:id", getIdController);
    //Login del usuario a la aplicación.
routerUser.post("/user/login", postLoginController);


//Borrar usuario

routerUser.delete("/borrar/:id", deleteUserController);

export default routerUser;
