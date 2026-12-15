import type { AppointmentStatus } from "@/enums/appointment";

export interface GetAppointmentsListInput {
  barbershopId: string;
  status?: AppointmentStatus;
}

export interface GetAppointmentsListOutput {
  appointments: Array<{
    id: string;
    barbershopId: string;
    haircutId: string;
    customerName: string;
    status: AppointmentStatus | null;
    date: string;
    time: string;
    createdAt: Date;
    updatedAt: Date;
    haircut: {
      id: string;
      name: string;
      durationInMinutes: number;
      priceInCents: number;
      isActive: boolean;
      createdAt: Date;
      updatedAt: Date;
    } | null;
  }>;
}
