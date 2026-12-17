/**
 * Event Entity - Validation Schemas
 */

import { z } from 'zod';
import {
  EventScope,
  EventType,
  EventStatus,
  EventCreatorRole,
} from './types';
import {
  EVENT_TITLE_MIN_LENGTH,
  EVENT_TITLE_MAX_LENGTH,
  EVENT_DESCRIPTION_MAX_LENGTH,
  CANCELLATION_REASON_MIN_LENGTH,
  CANCELLATION_REASON_MAX_LENGTH,
  DEFAULT_TIMEZONE,
} from './constants';

// ==================== Base Schemas ====================

/**
 * Date string schema (YYYY-MM-DD)
 */
export const dateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date format (YYYY-MM-DD)');

/**
 * Time string schema (HH:mm)
 */
export const timeStringSchema = z
  .string()
  .regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format (HH:mm)')
  .nullable();

/**
 * URL schema
 */
export const urlSchema = z
  .string()
  .url('Invalid URL')
  .nullable();

// ==================== Event Schema ====================

export const eventSchema = z.object({
  // Identity
  id: z.string(),
  title: z
    .string()
    .min(EVENT_TITLE_MIN_LENGTH)
    .max(EVENT_TITLE_MAX_LENGTH),
  description: z.string().max(EVENT_DESCRIPTION_MAX_LENGTH),

  // Scope & Visibility
  scope: z.nativeEnum(EventScope),
  organizationId: z.string(),
  orgUnitId: z.string().nullable(),
  orgUnitName: z.string().nullable(),

  // Type & Status
  type: z.nativeEnum(EventType),
  status: z.nativeEnum(EventStatus),

  // Timing
  startDate: dateStringSchema,
  endDate: dateStringSchema,
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  isAllDay: z.boolean(),
  timezone: z.string(),

  // Location
  location: z.string().nullable(),
  isVirtual: z.boolean(),
  meetingLink: urlSchema,

  // Organizer
  createdBy: z.string(),
  createdByName: z.string(),
  createdByRole: z.nativeEnum(EventCreatorRole),

  // Metadata
  attendeeCount: z.number().int().min(0).nullable(),
  isRecurring: z.boolean(),
  recurrenceRule: z.string().nullable(),

  // Cancellation
  cancelledAt: z.string().nullable(),
  cancelledBy: z.string().nullable(),
  cancellationReason: z.string().nullable(),

  // Timestamps
  createdAt: z.string(),
  updatedAt: z.string(),
});

// ==================== Request Schemas ====================

export const createEventRequestSchema = z
  .object({
    title: z
      .string()
      .min(EVENT_TITLE_MIN_LENGTH, `Title must be at least ${EVENT_TITLE_MIN_LENGTH} characters`)
      .max(EVENT_TITLE_MAX_LENGTH, `Title must not exceed ${EVENT_TITLE_MAX_LENGTH} characters`),
    description: z
      .string()
      .max(EVENT_DESCRIPTION_MAX_LENGTH, `Description must not exceed ${EVENT_DESCRIPTION_MAX_LENGTH} characters`),
    scope: z.nativeEnum(EventScope),
    orgUnitId: z.string().nullable(),
    type: z.nativeEnum(EventType),
    startDate: dateStringSchema,
    endDate: dateStringSchema,
    startTime: timeStringSchema,
    endTime: timeStringSchema,
    isAllDay: z.boolean(),
    timezone: z.string().default(DEFAULT_TIMEZONE),
    location: z.string().nullable(),
    isVirtual: z.boolean(),
    meetingLink: urlSchema,
    isRecurring: z.boolean(),
    recurrenceRule: z.string().nullable(),
  })
  .refine(
    (data) => {
      // If scope is ORG_UNIT, orgUnitId must be provided
      if (data.scope === EventScope.ORG_UNIT) {
        return data.orgUnitId !== null;
      }
      return true;
    },
    {
      message: 'Org unit ID is required for org-unit-level events',
      path: ['orgUnitId'],
    }
  )
  .refine(
    (data) => {
      // End date must be >= start date
      return new Date(data.endDate) >= new Date(data.startDate);
    },
    {
      message: 'End date must be on or after start date',
      path: ['endDate'],
    }
  )
  .refine(
    (data) => {
      // If virtual, meeting link should be provided
      if (data.isVirtual && !data.meetingLink) {
        return false;
      }
      return true;
    },
    {
      message: 'Meeting link is required for virtual events',
      path: ['meetingLink'],
    }
  );

export const updateEventRequestSchema = z.object({
  title: z
    .string()
    .min(EVENT_TITLE_MIN_LENGTH)
    .max(EVENT_TITLE_MAX_LENGTH)
    .optional(),
  description: z
    .string()
    .max(EVENT_DESCRIPTION_MAX_LENGTH)
    .optional(),
  type: z.nativeEnum(EventType).optional(),
  startDate: dateStringSchema.optional(),
  endDate: dateStringSchema.optional(),
  startTime: timeStringSchema.optional(),
  endTime: timeStringSchema.optional(),
  isAllDay: z.boolean().optional(),
  location: z.string().nullable().optional(),
  isVirtual: z.boolean().optional(),
  meetingLink: urlSchema.optional(),
});

export const cancelEventRequestSchema = z.object({
  reason: z
    .string()
    .min(
      CANCELLATION_REASON_MIN_LENGTH,
      `Reason must be at least ${CANCELLATION_REASON_MIN_LENGTH} characters`
    )
    .max(
      CANCELLATION_REASON_MAX_LENGTH,
      `Reason must not exceed ${CANCELLATION_REASON_MAX_LENGTH} characters`
    ),
});

export const eventFiltersSchema = z.object({
  scope: z.array(z.nativeEnum(EventScope)).optional(),
  type: z.array(z.nativeEnum(EventType)).optional(),
  status: z.array(z.nativeEnum(EventStatus)).optional(),
  startDate: dateStringSchema.optional(),
  endDate: dateStringSchema.optional(),
  orgUnitId: z.string().optional(),
  createdBy: z.string().optional(),
  search: z.string().optional(),
});

// ==================== Type Exports ====================

export type EventInput = z.infer<typeof eventSchema>;
export type CreateEventRequestInput = z.infer<typeof createEventRequestSchema>;
export type UpdateEventRequestInput = z.infer<typeof updateEventRequestSchema>;
export type CancelEventRequestInput = z.infer<typeof cancelEventRequestSchema>;
export type EventFiltersInput = z.infer<typeof eventFiltersSchema>;
