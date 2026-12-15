import type { AppointmentStatus } from "@/enums/appointment";

export interface CreateAppointmentInput {
  barbershopId: string;
  haircutId: string;
  customerName: string;
  appointmentDate: Date;
}

export interface CreateAppointmentOutput {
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
