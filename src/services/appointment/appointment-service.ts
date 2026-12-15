import { and, eq } from "drizzle-orm";
import { DEFAULT_TIMEZONE } from "@/constants/appointment";
import { db } from "@/db";
import { appointments } from "@/db/schema";
import { AppointmentCreationFailedError } from "@/errors/application/appointment/appointment-creation-failed-error";
import { AppointmentDoesNotBelongToBarbershopError } from "@/errors/application/appointment/appointment-does-not-belong-to-barbershop-error";
import { AppointmentNotFoundError } from "@/errors/application/appointment/appointment-not-found-error";
import { AppointmentUpdateFailedError } from "@/errors/application/appointment/appointment-update-failed-error";
import { ExistingAppointmentInScheduleError } from "@/errors/application/appointment/existing-appointment-in-schedule-error";
import { AuthenticatedBarbershopNotFoundError } from "@/errors/application/barbershop/authenticated-barbershop-not-found-error";
import { HaircutDoesNotBelongToBarbershopError } from "@/errors/application/haircut/haircut-does-not-belong-to-barbershop-error";
import { HaircutNotFoundError } from "@/errors/application/haircut/haircut-not-found-error";
import { InactiveHaircutSelectedError } from "@/errors/application/haircut/inactive-haircut-selected-error";
import { hasAppointmentsConflict } from "@/helpers/has-appointments-conflict";
import type { CreateAppointmentInput, CreateAppointmentOutput } from "@/types/appointment/create-appointment";
import type { GetAppointmentsListInput, GetAppointmentsListOutput } from "@/types/appointment/get-appointments-list";
import type { UpdateAppointmentInput, UpdateAppointmentOutput } from "@/types/appointment/update-appointment";

export class AppointmentService {
  async create({
    barbershopId,
    haircutId,
    customerName,
    appointmentDate,
  }: CreateAppointmentInput): Promise<CreateAppointmentOutput> {
    const [haircutToSchedule, barbershop] = await Promise.all([
      db.query.haircuts.findFirst({
        where: { id: haircutId },
      }),
      db.query.barbershops.findFirst({
        where: { id: barbershopId },
      }),
    ]);

    if (!barbershop) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    if (!haircutToSchedule) {
      throw new HaircutNotFoundError();
    }

    const doesHaircutBelongToBarbershop = haircutToSchedule.barbershopId === barbershop.id;

    if (!doesHaircutBelongToBarbershop) {
      throw new HaircutDoesNotBelongToBarbershopError();
    }

    const isHaircutActive = haircutToSchedule.isActive;

    if (!isHaircutActive) {
      throw new InactiveHaircutSelectedError();
    }

    const datetime = new Date(appointmentDate);

    const date = datetime.toLocaleDateString("sv-SE", {
      timeZone: DEFAULT_TIMEZONE,
    });

    const time = datetime.toLocaleTimeString("pt-BR", {
      timeZone: DEFAULT_TIMEZONE,
    });

    const sameDayAppointments = await db.query.appointments.findMany({
      where: {
        barbershopId,
        date: date,
      },
      with: { haircut: { columns: { durationInMinutes: true } } },
    });

    if (hasAppointmentsConflict(time, haircutToSchedule.durationInMinutes, sameDayAppointments)) {
      throw new ExistingAppointmentInScheduleError();
    }

    const [appointment] = await db
      .insert(appointments)
      .values({ barbershopId, haircutId, customerName, date, time })
      .returning();

    if (!appointment) {
      throw new AppointmentCreationFailedError();
    }

    return {
      appointment: {
        id: appointment.id,
        haircutId: appointment.haircutId,
        customerName: appointment.customerName,
        status: appointment.status,
        date: appointment.date,
        time: appointment.time,
        createdAt: appointment.createdAt,
        updatedAt: appointment.updatedAt,
      },
    };
  }

  async update({
    barbershopId,
    haircutId,
    appointmentId,
    appointmentDate,
    customerName,
    status,
  }: UpdateAppointmentInput): Promise<UpdateAppointmentOutput> {
    const [barbershop, appointment] = await Promise.all([
      db.query.barbershops.findFirst({
        where: { id: barbershopId },
      }),
      db.query.appointments.findFirst({
        where: { id: appointmentId },
      }),
    ]);

    if (!barbershop) {
      throw new AuthenticatedBarbershopNotFoundError();
    }

    if (!appointment) {
      throw new AppointmentNotFoundError();
    }

    const doesAppointmentBelongToBarbershop = appointment.barbershopId === barbershop.id;

    if (!doesAppointmentBelongToBarbershop) {
      throw new AppointmentDoesNotBelongToBarbershopError();
    }

    const datetime = appointmentDate ? new Date(appointmentDate) : undefined;

    const date = datetime?.toLocaleDateString("sv-SE", {
      timeZone: DEFAULT_TIMEZONE,
    });
    const time = datetime?.toLocaleTimeString("pt-BR", {
      timeZone: DEFAULT_TIMEZONE,
    });

    if (appointmentDate || haircutId) {
      const haircut = await db.query.haircuts.findFirst({
        where: {
          id: haircutId ?? appointment.haircutId,
          barbershopId,
        },
      });

      if (!haircut) {
        throw new HaircutNotFoundError();
      }

      if (haircutId && !haircut.isActive) {
        throw new InactiveHaircutSelectedError();
      }

      const sameDayAppointments = await db.query.appointments.findMany({
        where: {
          barbershopId,
          date: date ?? appointment.date,
          id: { ne: appointment.id },
        },
        with: { haircut: { columns: { durationInMinutes: true } } },
      });

      if (hasAppointmentsConflict(time ?? appointment.time, haircut.durationInMinutes, sameDayAppointments)) {
        throw new ExistingAppointmentInScheduleError();
      }
    }

    const [updatedAppointment] = await db
      .update(appointments)
      .set({ status, customerName, date, time, haircutId })
      .where(and(eq(appointments.id, appointment.id), eq(appointments.barbershopId, barbershop.id)))
      .returning();

    if (!updatedAppointment) {
      throw new AppointmentUpdateFailedError();
    }

    return {
      appointment: {
        id: updatedAppointment.id,
        haircutId: updatedAppointment.haircutId,
        customerName: updatedAppointment.customerName,
        status: updatedAppointment.status,
        date: updatedAppointment.date,
        time: updatedAppointment.time,
        createdAt: updatedAppointment.createdAt,
        updatedAt: updatedAppointment.updatedAt,
      },
    };
  }

  async getList({ barbershopId, status }: GetAppointmentsListInput): Promise<GetAppointmentsListOutput> {
    const appointments = await db.query.appointments.findMany({
      where: {
        barbershopId,
        ...(status === undefined ? {} : { status }),
      },
      with: {
        haircut: {
          columns: {
            barbershopId: false,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return { appointments };
  }
}
