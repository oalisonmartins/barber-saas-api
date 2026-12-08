import type { AppointmentStatus } from "@/enums/appointment";

export interface CreateAppointmentInput {
  userId: string;
  haircutId: string;
  customerName: string;
  appointmentDate: string;
}

export interface UpdateAppointmentInput extends Partial<CreateAppointmentInput> {
  userId: string;
  appointmentId: string;
  status?: AppointmentStatus;
}

export interface GetAppointmentsListInput {
  userId: string;
  status?: AppointmentStatus;
}
