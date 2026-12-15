import type { AppointmentStatus } from "@/enums/appointment";

export interface UpdateAppointmentInput {
  barbershopId: string;
  appointmentId: string;
  haircutId?: string;
  customerName?: string;
  appointmentDate?: Date;
  status?: AppointmentStatus;
}

export interface UpdateAppointmentOutput {
  appointment: {
    id: string;
    haircutId: string;
    customerName: string;
    status: AppointmentStatus | null;
    date: string;
    time: string;
    createdAt: Date;
    updatedAt: Date;
  };
}
