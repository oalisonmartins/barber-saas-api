import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  appointments: {
    customer: r.one.customers({
      from: r.appointments.customerId,
      to: r.customers.id,
    }),
    professional: r.one.professionals({
      from: r.appointments.professionalId,
      to: r.professionals.id,
    }),
    service: r.one.services({
      from: r.appointments.serviceId,
      to: r.services.id,
    }),
  },
  customers: {
    appointments: r.many.appointments(),
    professional: r.one.professionals({
      from: r.customers.preferredProfessionalId,
      to: r.professionals.id,
    }),
  },
  professionals: {
    appointments: r.many.appointments(),
    barbershopsViaBarbershopMembers: r.many.barbershops({
      alias: "barbershops_id_professionals_id_via_barbershopMembers",
    }),
    barbershopMembers: r.many.barbershopMembers(),
    barbershopsOwnerId: r.many.barbershops({
      alias: "barbershops_ownerId_professionals_id",
    }),
    customers: r.many.customers(),
  },
  services: {
    appointments: r.many.appointments(),
    barbershop: r.one.barbershops({
      from: r.services.barbershopId,
      to: r.barbershops.id,
    }),
  },
  barbershops: {
    professionals: r.many.professionals({
      from: r.barbershops.id.through(r.barbershopMembers.barbershopId),
      to: r.professionals.id.through(r.barbershopMembers.professionalId),
      alias: "barbershops_id_professionals_id_via_barbershopMembers",
    }),
    barbershopMembers: r.many.barbershopMembers(),
    barbershopOperatingDays: r.many.barbershopOperatingDays(),
    professional: r.one.professionals({
      from: r.barbershops.ownerId,
      to: r.professionals.id,
      alias: "barbershops_ownerId_professionals_id",
    }),
    services: r.many.services(),
    subscriptions: r.one.subscriptions(),
  },
  barbershopMembers: {
    barbershop: r.one.barbershops({
      from: r.barbershopMembers.barbershopId,
      to: r.barbershops.id,
    }),
    professional: r.one.professionals({
      from: r.barbershopMembers.professionalId,
      to: r.professionals.id,
    }),
  },
  barbershopOperatingDays: {
    barbershop: r.one.barbershops({
      from: r.barbershopOperatingDays.barbershopId,
      to: r.barbershops.id,
    }),
  },
  subscriptions: {
    barbershop: r.one.barbershops({
      from: r.subscriptions.barbershopId,
      to: r.barbershops.id,
    }),
  },
}));
