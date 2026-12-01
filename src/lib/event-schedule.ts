import { z } from "zod";

export const scheduleFields = {
  allDay: z.boolean().default(false),
  endsAt: z.iso.datetime({ offset: true }).nullable().optional(),
};

export const RESPONSE_DEADLINE_ERROR =
  "The response deadline cannot be later than the event date and time. Set 'Respond to event by' to the event date and time or an earlier time.";

export function validateSchedule(value: { allDay: boolean; startsAt: string; endsAt?: string | null; dueAt?: string | null }, ctx: z.RefinementCtx) {
  if (value.allDay && (!value.endsAt || new Date(value.endsAt) <= new Date(value.startsAt))) {
    ctx.addIssue({ code: "custom", path: ["endsAt"], message: "An all-day event needs an end after its start." });
  }
  if (value.dueAt && new Date(value.dueAt) > new Date(value.startsAt)) {
    ctx.addIssue({ code: "custom", path: ["dueAt"], message: RESPONSE_DEADLINE_ERROR });
  }
}
