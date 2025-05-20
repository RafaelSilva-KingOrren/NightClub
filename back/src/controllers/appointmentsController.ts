import { Request, Response } from "express";
import { AppointmentRegisterDTO } from "../dtos/AppointmentsDTO";
import { cancelAppointmentService, getAppointmentByIdService, getAppointmentService, registerAppointmentService } from "../service/appointmentService";
import { IAppointment } from "../interfaces/AppointmentsInterface";


export const getAppointmentsController = async (req: Request, res: Response): Promise<void> =>{

    try{
       const appointments: IAppointment[] = await getAppointmentService()
       res.status(200).json({
           msg:"Obtener todos los turnos de los usuarios",
           data: appointments
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const getAppointmentsByIdController = async (req: Request<{ id:string }>, res: Response): Promise<void> =>{

    try{
       const appointment: IAppointment = await getAppointmentByIdService(parseInt(req.params.id,10))
       res.status(200).json({
           msg:"Obtener el detalle de un turno especifico",
           data: appointment 
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const registerAppointmentsController = async (req: Request<unknown, unknown, AppointmentRegisterDTO>, res: Response): Promise<void> =>{

    try{
       const appointment: IAppointment = await registerAppointmentService(req.body)
       res.status(200).json({
           msg:"agendar un nuevo turno",
           data: appointment 
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const cancelStatusAppointmentsController = async (req: Request<{ id:string }>, res: Response): Promise<void> =>{

    try{
       await cancelAppointmentService(parseInt(req.params.id,10))
       res.status(200).json({
           msg:"turno cancelado",
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}