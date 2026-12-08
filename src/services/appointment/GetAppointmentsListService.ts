import { db } from "@/db";

interface GetAppointmentsListRequest {
  userId: string;
}

export class GetAppointmentsListService {
  async execute({ userId }: GetAppointmentsListRequest) {
    const appointments = await db.query.services.findMany({
      where: { userId },
      with: { haircut: { columns: { userId: false } } },
      orderBy: { createdAt: "desc" },
    });

    return appointments;
  }
}
