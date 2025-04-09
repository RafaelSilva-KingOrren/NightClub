"use strict";
//Importamos la interface de ./interface que es nuestro constructor de usuarios. y a su vez importamos su data transfer object (línea 5 y 6)
//Creamos en una constante el arreglo de usuarios vacío que es donde almacenaremos por ahora los usuarios a falta de una base de datos. (línea 8) y una constante para el conteo de ids (línea 10)   
//Exportamos nuestros funciones de servicios para su uso en ./controllers (línea 14 en adelante)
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
exports.putAppointmentService = exports.postNewAppointmentService = exports.getIdAppointmentService = exports.getAppointmentService = exports.deleteUserService = exports.postLoginService = exports.getIdService = exports.getUserService = exports.createUserService = void 0;
const usuarios = [];
let id = 1;
//Users
//Registro de un nuevo usuario.
const createUserService = (userData) => __awaiter(void 0, void 0, void 0, function* () {
    const newUser = {
        id: id++,
        name: userData.name,
        email: userData.email,
        password: userData.password,
        cita: userData.cita
    };
    usuarios.push(newUser);
    return newUser;
});
exports.createUserService = createUserService;
//Obtener el listado de todos los usuarios.
const getUserService = () => __awaiter(void 0, void 0, void 0, function* () {
    return usuarios;
});
exports.getUserService = getUserService;
//Obtener el detalle de un usuario específico.
const getIdService = () => __awaiter(void 0, void 0, void 0, function* () {
    return "Obtener el detalle de un usuario específico.";
});
exports.getIdService = getIdService;
//Login del usuario a la aplicación.
const postLoginService = () => __awaiter(void 0, void 0, void 0, function* () {
    return "Obtener el detalle de un usuario específico.";
});
exports.postLoginService = postLoginService;
const deleteUserService = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const index = usuarios.findIndex(user => user.id === id);
    if (index === -1) {
        usuarios.splice(index, 1);
        return usuarios;
    }
    else {
        usuarios.splice(index, 1);
        return "Usuario no encontrado";
    }
});
exports.deleteUserService = deleteUserService;
//Obtener el listado de todos los turnos de todos los usuarios.
const getAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.getAppointmentService = getAppointmentService;
//Obtener el detalle de un turno específico.
const getIdAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.getIdAppointmentService = getIdAppointmentService;
//Agendar un nuevo turno.
const postNewAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.postNewAppointmentService = postNewAppointmentService;
//Cambiar el estatus de un turno a “cancelled”.
const putAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.putAppointmentService = putAppointmentService;
