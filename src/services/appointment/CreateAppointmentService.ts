import { db } from "@/db";
import { appointments } from "@/db/schema";

interface CreateAppointmentRequest {
  userId: string;
  haircutId: string;
  customerName: string;
}

export class CreateAppointmentService {
  async execute({ userId, haircutId, customerName }: CreateAppointmentRequest) {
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

    const [appointment] = await db
      .insert(appointments)
      .values({ userId, haircutId, customerName })
      .returning();

    if (!appointment) {
      throw new Error("Appointment creation failed.");
    }

    return {
      id: appointment.id,
      haircutId: appointment.haircutId,
      customerName: appointment.customerName,
      createdAt: appointment.createdAt,
      updatedAt: appointment.updatedAt,
    };
  }
}
