import { db } from "@/db";
import { appointments } from "@/db/schema";
import { toMinutes } from "@/helpers/to-minutes";

interface CreateAppointmentRequest {
  userId: string;
  haircutId: string;
  customerName: string;
  appointmentDate: string;
}

export class CreateAppointmentService {
  async execute({ userId, haircutId, customerName, appointmentDate }: CreateAppointmentRequest) {
    const [haircutToSchedule, user] = await Promise.all([
      db.query.haircuts.findFirst({
        where: { id: haircutId },
      }),
      db.query.users.findFirst({
        where: { id: userId },
      }),
    ]);

    if (!user) {
      throw new Error("Authenticated user not found.");
    }

    if (!haircutToSchedule) {
      throw new Error("Haircut not found.");
    }

    const isHaircutBelongsToUser = haircutToSchedule.userId === user.id;
    if (!isHaircutBelongsToUser) {
      throw new Error("Selected haircut do not belongs to user.");
    }

    const isHaircutActive = haircutToSchedule.isActive;
    if (!isHaircutActive) {
      throw new Error("Selected haircut is not active.");
    }

    const datetime = new Date(appointmentDate);
    const timeZone = "America/Sao_Paulo";

    const date = datetime.toLocaleDateString("sv-SE", { timeZone });
    const time = datetime.toLocaleTimeString("pt-BR", { timeZone });

    const sameDayAppointments = await db.query.appointments.findMany({
      where: {
        userId,
        date: date,
      },
      with: { haircut: { columns: { durationInMinutes: true } } },
    });

    const start = toMinutes(time);
    const end = start + haircutToSchedule.durationInMinutes;

    const hasConflict = sameDayAppointments.some((other) => {
      const otherStart = toMinutes(other.time);
      const otherEnd = otherStart + (other.haircut?.durationInMinutes ?? 0);

      return start <= otherEnd && otherStart <= end;
    });

    if (hasConflict) {
      throw new Error("Existing appointment in schedule.");
    }

    const [appointment] = await db
      .insert(appointments)
      .values({ userId, haircutId, customerName, date, time })
      .returning();

    if (!appointment) {
      throw new Error("Appointment creation failed.");
    }

    return {
      id: appointment.id,
      haircutId: appointment.haircutId,
      customerName: appointment.customerName,
      status: appointment.status,
      date: appointment.date,
      time: appointment.time,
      createdAt: appointment.createdAt,
      updatedAt: appointment.updatedAt,
    };
  }
}
