import { AppointmentRegisterDTO } from "../dtos/AppointmentsDTO"
import { Appointment } from "../entities/Appointment.entity"
import { Status } from "../interfaces/AppointmentsInterface"
import { getUserByIdService } from "./userService"
import { appointmentRepository } from "../repository/appointModelRepo"
import { CustomError } from "../utils/customError"

export const getAppointmentService = async (): Promise<Appointment[]> => {
    const appointments: Appointment[] = await appointmentRepository.find()
    if(appointments.length === 0) throw new CustomError(404, `No se encontraron fiestas locas (Que mal UnU)`)
    return appointments
}

export const getAppointmentByIdService = async(id: number): Promise<Appointment> => {
    if (!id || isNaN(id)) {
        throw new CustomError(400, "El ID proporcionado no es válido");
    }

    const appointmentFound = await appointmentRepository.findOne({
        where: { id },
        relations: ["user"] 
    });

    if (!appointmentFound) {
        throw new CustomError(404, `La cita con id: ${id} no existe o no fue encontrada`);
    }

    return appointmentFound;
}

export interface AppointmentValidationResult {
    success: boolean;
    message: string;
    appointment?: Appointment;
}

export const registerAppointmentService = async (appointment: AppointmentRegisterDTO): Promise<AppointmentValidationResult> => {
    await getUserByIdService(appointment.userId)
    
    const allowValidation = await appointmentRepository.validateAllowAppointment(appointment.date, appointment.time)
    if (!allowValidation.isValid) {
        return {
            success: false,
            message: allowValidation.message
        }
    }
    const existingValidation = await appointmentRepository.validateExistingAppointment(appointment.userId, appointment.date, appointment.time)
    if (!existingValidation.isValid) {
        return {
            success: false,
            message: existingValidation.message
        }
    }

    const newAppointment = appointmentRepository.create({
        date: appointment.date,
        time: appointment.time,
        status: Status.active,
        user: {
            id: appointment.userId
        }
    })
    
    const savedAppointment = await appointmentRepository.save(newAppointment)
    return {
        success: true,
        message: "Cita agendada exitosamente",
        appointment: savedAppointment
    }
}

export const cancelAppointmentService = async (id: number): Promise<void> => {
    const appointmentFound = await appointmentRepository.findOne({where:{id}})
    if(!appointmentFound) throw new Error ( `El turno con id: ${id}, no existe o no fue encontrado`)
    appointmentFound.status = Status.cancelled
    await appointmentRepository.save(appointmentFound)
}