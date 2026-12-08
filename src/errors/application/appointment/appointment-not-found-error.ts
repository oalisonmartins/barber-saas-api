import { NotFoundError } from "../../http";

export class AppointmentNotFoundError extends NotFoundError {
  readonly code = "APPOINTMENT_NOT_FOUND";

  constructor() {
    super("Appointment not found.");
  }
}
