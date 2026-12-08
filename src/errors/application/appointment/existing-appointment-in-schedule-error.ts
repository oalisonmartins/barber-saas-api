import { ConflictError } from "../../http";

export class ExistingAppointmentInScheduleError extends ConflictError {
  readonly code = "EXISTING_APPOINTMENT_IN_SCHEDULE";

  constructor() {
    super("Existing appointment in schedule.");
  }
}
