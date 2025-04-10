"use strict";
//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 6 y 26)    
//Importamos los controladores de ./controllers para que el enrutado haga su trabajo con ellos (línea 7, 13 en adelante)
//Creamos una constante donde guardaremos nuestras rutas en este caso las rutas de usuarios "routerUser" y lo exportamos (línea 9 y 26)
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const routerUser = (0, express_1.Router)();
//Users
//Registro de un nuevo usuario.
routerUser.post("/users/register", userController_1.createUserController);
//Obtener el listado de todos los usuarios.
routerUser.get("/users", userController_1.getUserController);
//Obtener el detalle de un usuario específico.
routerUser.get("/user/:id", userController_1.getIdController);
//Login del usuario a la aplicación.
routerUser.post("/user/login", userController_1.postLoginController);
//Borrar usuario
routerUser.delete("/borrar/:id", userController_1.deleteUserController);
exports.default = routerUser;
