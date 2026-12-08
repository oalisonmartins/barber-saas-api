import { UnexpectedError } from "../../http";

export class AppointmentCreationFailedError extends UnexpectedError {
  readonly code = "APPOINTMENT_CREATION_FAILED";

  constructor() {
    super("Appointment creation failed.");
  }
}
