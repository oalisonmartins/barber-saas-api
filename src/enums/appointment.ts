import { appointmentStatus } from "@/db/schema";

export const APPOINTMENTS_STATUS = appointmentStatus.enumValues;
export type AppointmentStatus = (typeof APPOINTMENTS_STATUS)[number];
