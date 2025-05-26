import { Request, Response } from "express";
import { AppointmentRegisterDTO } from "../dtos/AppointmentsDTO";
import { cancelAppointmentService, getAppointmentByIdService, getAppointmentService, registerAppointmentService } from "../service/appointmentService";
import { Appointment } from "../entities/Appointment.entity";
import { CustomError } from "../utils/customError";

export const getAppointmentsController = async (req: Request, res: Response): Promise<void> =>{
    try {
        const appointments: Appointment[] = await getAppointmentService();
        res.status(200).json({
            success: true,
            message: "Obtener todos las citas de fiestas de los usuarios",
            data: appointments
        });
    } catch(error) {
        if (error instanceof CustomError) {
            res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        } else {
            res.status(500).json({
                success: false,
                message: "Error interno del servidor",
                error: error instanceof Error ? error.message : "Error desconocido"
            });
        }
    }
}

export const getAppointmentsByIdController = async (req: Request<{ id:string }>, res: Response): Promise<void> =>{
    try {
        const id = req.params.id;
        const parsedId = Number(id);
        
        if (!id || Number.isNaN(parsedId) || parsedId <= 0) {
            res.status(400).json({
                success: false,
                message: "El ID proporcionado no es válido"
            });
            return;
        }
        const appointment: Appointment = await getAppointmentByIdService(parsedId);
        if (!appointment) {
            res.status(404).json({
                success: false,
                message: `No existe una cita con el ID: ${parsedId}`
            });
            return;
        }

        res.status(200).json({
            success: true,
            message: `Aquí está su cita para la fecha ${appointment.date} y hora ${appointment.time}`,
            data: appointment 
        });
    } catch(error) {
        res.status(404).json({
            success: false,
            error: error instanceof Error ? error.message : "Error desconocido"
        });
    }
}

export const registerAppointmentsController = async (req: Request<unknown, unknown, AppointmentRegisterDTO>, res: Response): Promise<void> =>{
    try {
        const result = await registerAppointmentService(req.body)
        
        if (!result.success) {
            res.status(400).json({
                success: false,
                message: result.message
            })
            return
        }

        res.status(201).json({
            success: true,
            message: result.message,
            data: result.appointment
        })
    } catch(error) {
        res.status(500).json({
            success: false,
            message: "Error interno del servidor al procesar la cita",
            error: error instanceof Error ? error.message : "Error desconocido"
        })
    }
}
export const cancelStatusAppointmentsController = async (req: Request<{ id:string }>, res: Response): Promise<void> =>{

    try{
       await cancelAppointmentService(parseInt(req.params.id,10))
       res.status(200).json({
           msg:"Fiesta loca cancelada con éxito :c",
        })
    }catch(error){
       res.status(404).json({
           msg: "No se pudo cancelar la cita (mejor así ;D)",
           error:error
        })
    }
}