import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import type { AppointmentStatus } from "@/enums/appointment";
import { toMinutes } from "@/helpers/to-minutes";

interface UpdateAppointmentRequest {
  userId: string;
  appointmentId: string;
  appointmentDate?: string;
  status?: AppointmentStatus;
  customerName?: string;
  haircutId?: string;
}

export class UpdateAppointmentService {
  async execute({
    userId,
    appointmentId,
    appointmentDate,
    status,
    customerName,
    haircutId,
  }: UpdateAppointmentRequest) {
    const [user, appointment] = await Promise.all([
      db.query.users.findFirst({
        where: { id: userId },
      }),
      db.query.appointments.findFirst({
        where: { id: appointmentId },
      }),
    ]);

    if (!user) {
      throw new Error("Authenticated user not found.");
    }
    if (!appointment) {
      throw new Error("Selected appointment not found.");
    }

    const isAppointmentBelongsToUser = appointment.userId === user.id;
    if (!isAppointmentBelongsToUser) {
      throw new Error("Selected appointment do not belongs to user.");
    }

    const datetime = appointmentDate ? new Date(appointmentDate) : undefined;
    const timeZone = "America/Sao_Paulo";

    const date = datetime?.toLocaleDateString("sv-SE", { timeZone });
    const time = datetime?.toLocaleTimeString("pt-BR", { timeZone });

    if (appointmentDate || haircutId) {
      const haircut = await db.query.haircuts.findFirst({
        where: { id: haircutId ?? appointment.haircutId, userId },
      });

      if (!haircut) {
        throw new Error("Haircut not found.");
      }

      if (haircutId && !haircut.isActive) {
        throw new Error("Selected haircut is not active.");
      }

      const sameDayAppointments = await db.query.appointments.findMany({
        where: {
          userId,
          date: date ?? appointment.date,
          id: { ne: appointment.id },
        },
        with: { haircut: { columns: { durationInMinutes: true } } },
      });

      const start = toMinutes(time ?? appointment.time);
      const end = start + haircut.durationInMinutes;

      const hasConflict = sameDayAppointments.some((other) => {
        const otherStart = toMinutes(other.time);
        const otherEnd = otherStart + (other.haircut?.durationInMinutes ?? 0);

        return start < otherEnd && otherStart < end;
      });

      if (hasConflict) {
        throw new Error("Existing appointment in schedule.");
      }
    }

    const [completedAppointment] = await db
      .update(appointments)
      .set({ status, customerName, date, time, haircutId })
      .where(and(eq(appointments.id, appointment.id), eq(appointments.userId, user.id)))
      .returning();

    if (!completedAppointment) {
      throw new Error("Appointment completion failed.");
    }

    return {
      id: completedAppointment.id,
      haircutId: completedAppointment.haircutId,
      customerName: completedAppointment.customerName,
      status: completedAppointment.status,
      date: completedAppointment.date,
      time: completedAppointment.time,
      createdAt: completedAppointment.createdAt,
      updatedAt: completedAppointment.updatedAt,
    };
  }
}
