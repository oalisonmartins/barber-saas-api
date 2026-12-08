import { db } from "@/db";
import type { AppointmentStatus } from "@/enums/appointment";

interface GetAppointmentsListRequest {
  userId: string;
  status?: AppointmentStatus;
}

export class GetAppointmentsListService {
  async execute({ userId, status }: GetAppointmentsListRequest) {
    const appointments = await db.query.appointments.findMany({
      where: {
        userId,
        // Status não especificado = pega todos; senão = filtra
        ...(status === undefined ? {} : { status }),
      },
      with: {
        haircut: {
          columns: { userId: false },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return appointments;
  }
}
