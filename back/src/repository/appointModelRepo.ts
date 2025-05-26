import { Appointment } from "../entities/Appointment.entity";
import { AppDataSource } from "../config/data-source";
import { IAppointmentValidationResponse } from "../interfaces/AppointmentsInterface";

export const appointmentRepository = AppDataSource.getRepository(Appointment).extend({

    validateAllowAppointment: async function (date: Date, time: string): Promise<IAppointmentValidationResponse> {
        const [hours, minutes] = time.split(':').map(Number);
        const appointmentDate = new Date(date);
        appointmentDate.setHours(hours, minutes, 0);
        const today = new Date()

        const appointmentDateInMex = new Date(appointmentDate.getTime() - 5 * 60 * 60 * 1000);
        const todayInMex = new Date(new Date().getTime() - 5 * 60 * 60 * 1000);

        if(appointmentDateInMex < todayInMex) {
            return {
                isValid: false,
                message: "La fecha de la cita debe ser posterior a la fecha actual"
            };
        }

        const diffMilliseconds = today.getTime() - appointmentDate.getTime();
        const diffInHours = diffMilliseconds / (1000 * 60 * 60);
        if(diffInHours > 24) {
            return {
                isValid: false,
                message: "La cita debe ser al menos 24 horas adelantada"
            };
        }

        const dayOfWeek = appointmentDateInMex.getUTCDay()
        if(dayOfWeek === 5 || dayOfWeek === 6) {
            return {
                isValid: false,
                message: "No se pueden agendar citas en fin de semana"
            };
        }

        if(hours < 4 || hours > 13) {
            return {
                isValid: false,
                message: "Solo se pueden agendar fiestas locas entre 4am y 1pm"
            };
        }

        return {
            isValid: true,
            message: "La fecha y hora de la cita son válidas"
        };
    },

    validateExistingAppointment: async function(userId: number, date: Date, time: string): Promise<IAppointmentValidationResponse> {
       const appointmentFound = await this.findOne({
            where:{
                user:{
                    id: userId
                },
                time: time,
                date: date
        }})
        
        if(appointmentFound) {
            return {
                isValid: false,
                message: `La cita para la fiesta ya fue agendada para la fecha ${date} y hora ${time}`
            };
        }

        return {
            isValid: true,
            message: "No existe una cita previa para esta fecha y hora"
        };
    }
})