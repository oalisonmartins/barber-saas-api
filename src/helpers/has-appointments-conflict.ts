import { GAP_IN_MINUTES } from "@/constants/appointment";
import { toMinutes } from "./to-minutes";

interface ScheduledAppointment {
  time: string;
  haircut: { durationInMinutes: number } | null;
}

export function hasAppointmentsConflict(
  time: string,
  durationInMinutes: number,
  others: ScheduledAppointment[],
) {
  const start = toMinutes(time);
  const end = start + durationInMinutes;

  return others.some((other) => {
    const otherStart = toMinutes(other.time);
    const otherEnd = otherStart + (other.haircut?.durationInMinutes ?? 0);

    return start < otherEnd + GAP_IN_MINUTES && otherStart < end + GAP_IN_MINUTES;
  });
}
