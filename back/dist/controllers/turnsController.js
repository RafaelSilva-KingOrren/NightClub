"use strict";
//Importamos las funciones request y response de la librería express (línea 8)
//Importamos los servicios de ./services ./turnServices para que nuestros controladores los utilicen (línea 9)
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
exports.putAppointmentController = exports.postNewAppointmentController = exports.getIdAppointmentController = exports.getAppointmentController = void 0;
//Appoinments
//Obtener el listado de todos los turnos de todos los usuarios.
const getAppointmentController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.status(200).json({ message: `Obtener el listado de todos los turnos de todos los usuarios.` });
});
exports.getAppointmentController = getAppointmentController;
//Obtener el detalle de un turno específico.
const getIdAppointmentController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const userId = req.params.id;
    console.log(`ID recibido: ${userId}`);
    res.status(200).json({ message: `Obtener el detalle de un turno específico.` });
});
exports.getIdAppointmentController = getIdAppointmentController;
//Agendar un nuevo turno.
const postNewAppointmentController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.status(200).json({ message: `Agendar un nuevo turno.` });
});
exports.postNewAppointmentController = postNewAppointmentController;
//Cambiar el estatus de un turno a “cancelled”.
const putAppointmentController = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.status(200).json({ message: `Cambiar el estatus de un turno a “cancelled”.` });
});
exports.putAppointmentController = putAppointmentController;
