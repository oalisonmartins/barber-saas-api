import { UnexpectedError } from "../../http";

export class AppointmentUpdateFailedError extends UnexpectedError {
  readonly code = "APPOINTMENT_UPDATE_FAILED";

  constructor() {
    super("Appointment update failed.");
  }
}
