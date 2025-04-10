"use strict";
//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 6 y 26)    
//Importamos los controladores de ./controllers para que el enrutado haga su trabajo con ellos (línea 7, 13 en adelante)
//Creamos una constante donde guardaremos nuestras rutas en este caso las rutas de usuarios "routerUser" y lo exportamos (línea 9 y 26)
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController_1 = require("../controllers/userController");
const routerCredential = (0, express_1.Router)();
//Credentials
//Crear credencial
routerCredential.post("/credentials/register", userController_1.createUserController);
//Obtener la credential especificada
routerCredential.get("/credentials", userController_1.getUserController);
exports.default = routerCredential;
