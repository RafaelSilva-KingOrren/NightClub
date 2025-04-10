"use strict";
//Importamos las funciones request y response de la librería express (línea 8)
//Importamos los servicios de ./services para que nuestros controladores los utilicen (línea 9)
//Importamos la interface de ./interface que es nuestro constructor de usuarios (línea 10)
//Exportamos todas nuestras funciones de controladores para que los utilice el enrutado. (línea 15 en adelante)
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUserController = exports.postLoginController = exports.getIdController = exports.getUserController = exports.createUserController = void 0;
const userService_1 = require("../services/userService");
//Users
//Registro de un nuevo usuario.
const createUserController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name, email, birthdate, nDni, credentialsId } = req.body;
    const newUser = yield (0, userService_1.createUserService)({ name, email, birthdate, nDni, credentialsId });
    res.status(201).json(newUser);
});
exports.createUserController = createUserController;
//Obtener el listado de todos los usuarios.
const getUserController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const allUsers = yield (0, userService_1.getUserService)();
    res.status(200).json(allUsers);
});
exports.getUserController = getUserController;
//Obtener el detalle de un usuario específico.
const getIdController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = req.params.id;
    console.log(`ID recibido: ${userId}`);
    res.status(200).json({ message: `Obtener el detalle de un usuario específico.` });
});
exports.getIdController = getIdController;
//Login del usuario a la aplicación.
const postLoginController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.status(200).json({ message: `Login del usuario a la aplicación.` });
});
exports.postLoginController = postLoginController;
//Borrar usuario
const deleteUserController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const id = parseInt(req.params.id);
    const result = yield (0, userService_1.deleteUserService)(id);
    if (typeof result === "string") {
        res.status(404).json({ message: result });
    }
    else {
        res.status(200).json({ message: "Usuario eliminado", usuarios: result });
    }
});
exports.deleteUserController = deleteUserController;
