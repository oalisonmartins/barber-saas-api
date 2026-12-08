import { ForbiddenError } from "../../http";

export class AppointmentDoesNotBelongToBarbershopError extends ForbiddenError {
  readonly code = "APPOINTMENT_DOES_NOT_BELONG_TO_BARBERSHOP";

  constructor() {
    super("Appointment does not belong to barbershop.");
  }
}
