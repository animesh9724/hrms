// // /**
// //  * Feature: Create Event - Form Component
// //  */
// 
// // 'use client';
// 
// // import { Controller, useForm } from 'react-hook-form';
// // import { zodResolver } from '@hookform/resolvers/zod';
// // import {
// //   createEventRequestSchema,
// //   EventScope,
// //   EventType,
// //   EVENT_SCOPE_LABELS,
// //   EVENT_TYPE_LABELS,
// //   DEFAULT_TIMEZONE,
// // } from '@/entities/event';
// // import type { CreateEventRequest } from '@/entities/event';
// // import {
// //   Field,
// //   FieldDescription,
// //   FieldError,
// //   FieldGroup,
// //   FieldLabel,
// // } from '@/shared/ui/field';
// // import { Input } from '@/shared/ui/input';
// // import {
// //   InputGroup,
// //   InputGroupTextarea,
// // } from '@/shared/ui/input-group';
// // import {
// //   Select,
// //   SelectContent,
// //   SelectItem,
// //   SelectTrigger,
// //   SelectValue,
// // } from '@/shared/ui/select';
// // import { Button } from '@/shared/ui/button';
// // import { Switch } from '@/shared/ui/switch';
// 
// // export interface CreateEventFormProps {
// //   employeeRole: string;
// //   employeeOrgUnitId: string;
// //   canCreateOrgEvent: boolean;
// //   canCreateOrgUnitEvent: boolean;
// //   onSubmit: (data: CreateEventRequest) => Promise<void>;
// //   onCancel: () => void;
// //   isLoading: boolean;
// // }
// 
// // export function CreateEventForm({
// //   employeeRole,
// //   employeeOrgUnitId,
// //   canCreateOrgEvent,
// //   canCreateOrgUnitEvent,
// //   onSubmit,
// //   onCancel,
// //   isLoading,
// // }: CreateEventFormProps) {
//   const form = useForm<CreateEventRequest>({
//     resolver: zodResolver(createEventRequestSchema),
//     defaultValues: {
//       title: '',
//       description: '',
//       scope: canCreateOrgEvent ? EventScope.ORGANIZATION : EventScope.ORG_UNIT,
//       orgUnitId: canCreateOrgEvent ? null : employeeOrgUnitId,
//       type: EventType.MEETING,
//       startDate: new Date().toISOString().split('T')[0],
//       endDate: new Date().toISOString().split('T')[0],
//       startTime: '09:00',
//       endTime: '10:00',
//       isAllDay: false,
//       timezone: DEFAULT_TIMEZONE,
//       location: null,
//       isVirtual: false,
//       meetingLink: null,
//       isRecurring: false,
//       recurrenceRule: null,
//     },
//   });
// 
//   const isAllDay = form.watch('isAllDay');
//   const isVirtual = form.watch('isVirtual');
//   const scope = form.watch('scope');
// 
//   const handleSubmit = form.handleSubmit(async (data) => {
//     await onSubmit(data);
//   });
// 
//   return (
//     <form id="create-event-form" onSubmit={handleSubmit}>
//       <FieldGroup>
//         {/* Title */}
//         <Controller
//           name="title"
//           control={form.control}
//           render={({ field, fieldState }) => (
//             <Field data-invalid={fieldState.invalid}>
//               <FieldLabel htmlFor="event-title">Event Title *</FieldLabel>
//               <Input
//                 {...field}
//                 id="event-title"
//                 placeholder="Enter event title"
//                 aria-invalid={fieldState.invalid}
//                 disabled={isLoading}
//               />
//               {fieldState.invalid && (
//                 <FieldError errors={[fieldState.error]} />
//               )}
//             </Field>
//           )}
//         />
// 
//         {/* Description */}
//         <Controller
//           name="description"
//           control={form.control}
//           render={({ field, fieldState }) => (
//             <Field data-invalid={fieldState.invalid}>
//               <FieldLabel htmlFor="event-description">
//                 Description *
//               </FieldLabel>
//               <InputGroup>
//                 <InputGroupTextarea
//                   {...field}
//                   id="event-description"
//                   placeholder="Enter event description"
//                   rows={4}
//                   className="min-h-24 resize-none"
//                   aria-invalid={fieldState.invalid}
//                   disabled={isLoading}
//                 />
//               </InputGroup>
//               {fieldState.invalid && (
//                 <FieldError errors={[fieldState.error]} />
//               )}
//             </Field>
//           )}
//         />
// 
//         {/* Scope - Only show if user can create org-level events */}
//         {canCreateOrgEvent && (
//           <Controller
//             name="scope"
//             control={form.control}
//             render={({ field, fieldState }) => (
//               <Field data-invalid={fieldState.invalid}>
//                 <FieldLabel htmlFor="event-scope">Event Scope *</FieldLabel>
//                 <Select
//                   value={field.value}
//                   onValueChange={field.onChange}
//                   disabled={isLoading}
//                 >
//                   <SelectTrigger id="event-scope">
//                     <SelectValue placeholder="Select scope" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value={EventScope.ORGANIZATION}>
//                       {EVENT_SCOPE_LABELS[EventScope.ORGANIZATION]}
//                     </SelectItem>
//                     <SelectItem value={EventScope.ORG_UNIT}>
//                       {EVENT_SCOPE_LABELS[EventScope.ORG_UNIT]}
//                     </SelectItem>
//                   </SelectContent>
//                 </Select>
//                 <FieldDescription>
//                   Organization events are visible to everyone
//                 </FieldDescription>
//                 {fieldState.invalid && (
//                   <FieldError errors={[fieldState.error]} />
//                 )}
//               </Field>
//             )}
//           />
//         )}
// 
//         {/* Event Type */}
//         <Controller
//           name="type"
//           control={form.control}
//           render={({ field, fieldState }) => (
//             <Field data-invalid={fieldState.invalid}>
//               <FieldLabel htmlFor="event-type">Event Type *</FieldLabel>
//               <Select
//                 value={field.value}
//                 onValueChange={field.onChange}
//                 disabled={isLoading}
//               >
//                 <SelectTrigger id="event-type">
//                   <SelectValue placeholder="Select type" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   {Object.values(EventType).map((type) => (
//                     <SelectItem key={type} value={type}>
//                       {EVENT_TYPE_LABELS[type]}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//               {fieldState.invalid && (
//                 <FieldError errors={[fieldState.error]} />
//               )}
//             </Field>
//           )}
//         />
// 
//         {/* Date Range */}
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//           <Controller
//             name="startDate"
//             control={form.control}
//             render={({ field, fieldState }) => (
//               <Field data-invalid={fieldState.invalid}>
//                 <FieldLabel htmlFor="event-start-date">
//                   Start Date *
//                 </FieldLabel>
//                 <Input
//                   {...field}
//                   id="event-start-date"
//                   type="date"
//                   aria-invalid={fieldState.invalid}
//                   disabled={isLoading}
//                 />
//                 {fieldState.invalid && (
//                   <FieldError errors={[fieldState.error]} />
//                 )}
//               </Field>
//             )}
//           />
// 
//           <Controller
//             name="endDate"
//             control={form.control}
//             render={({ field, fieldState }) => (
//               <Field data-invalid={fieldState.invalid}>
//                 <FieldLabel htmlFor="event-end-date">End Date *</FieldLabel>
//                 <Input
//                   {...field}
//                   id="event-end-date"
//                   type="date"
//                   aria-invalid={fieldState.invalid}
//                   disabled={isLoading}
//                 />
//                 {fieldState.invalid && (
//                   <FieldError errors={[fieldState.error]} />
//                 )}
//               </Field>
//             )}
//           />
//         </div>
// 
//         {/* All Day Toggle */}
//         <Controller
//           name="isAllDay"
//           control={form.control}
//           render={({ field }) => (
//             <Field
//               orientation="horizontal"
//               className="flex items-center justify-between rounded-lg border p-3"
//             >
//               <div className="space-y-0.5">
//                 <FieldLabel>All Day Event</FieldLabel>
//                 <FieldDescription className="text-xs">
//                   Event lasts the entire day
//                 </FieldDescription>
//               </div>
//               <Switch
//                 checked={field.value}
//                 onCheckedChange={field.onChange}
//                 disabled={isLoading}
//               />
//             </Field>
//           )}
//         />
// 
//         {/* Start/End Time (if not all day) */}
//         {!isAllDay && (
//           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//             <Controller
//               name="startTime"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field data-invalid={fieldState.invalid}>
//                   <FieldLabel htmlFor="event-start-time">
//                     Start Time
//                   </FieldLabel>
//                   <Input
//                     {...field}
//                     id="event-start-time"
//                     type="time"
//                     value={field.value || ''}
//                     aria-invalid={fieldState.invalid}
//                     disabled={isLoading}
//                   />
//                   {fieldState.invalid && (
//                     <FieldError errors={[fieldState.error]} />
//                   )}
//                 </Field>
//               )}
//             />
// 
//             <Controller
//               name="endTime"
//               control={form.control}
//               render={({ field, fieldState }) => (
//                 <Field data-invalid={fieldState.invalid}>
//                   <FieldLabel htmlFor="event-end-time">End Time</FieldLabel>
//                   <Input
//                     {...field}
//                     id="event-end-time"
//                     type="time"
//                     value={field.value || ''}
//                     aria-invalid={fieldState.invalid}
//                     disabled={isLoading}
//                   />
//                   {fieldState.invalid && (
//                     <FieldError errors={[fieldState.error]} />
//                   )}
//                 </Field>
//               )}
//             />
//           </div>
//         )}
// 
//         {/* Virtual Toggle */}
//         <Controller
//           name="isVirtual"
//           control={form.control}
//           render={({ field }) => (
//             <Field
//               orientation="horizontal"
//               className="flex items-center justify-between rounded-lg border p-3"
//             >
//               <div className="space-y-0.5">
//                 <FieldLabel>Virtual Event</FieldLabel>
//                 <FieldDescription className="text-xs">
//                   Event will be held online
//                 </FieldDescription>
//               </div>
//               <Switch
//                 checked={field.value}
//                 onCheckedChange={field.onChange}
//                 disabled={isLoading}
//               />
//             </Field>
//           )}
//         />
// 
//         {/* Location (if not virtual) */}
//         {!isVirtual && (
//           <Controller
//             name="location"
//             control={form.control}
//             render={({ field, fieldState }) => (
//               <Field data-invalid={fieldState.invalid}>
//                 <FieldLabel htmlFor="event-location">Location</FieldLabel>
//                 <Input
//                   {...field}
//                   id="event-location"
//                   placeholder="Enter event location"
//                   value={field.value || ''}
//                   aria-invalid={fieldState.invalid}
//                   disabled={isLoading}
//                 />
//                 {fieldState.invalid && (
//                   <FieldError errors={[fieldState.error]} />
//                 )}
//               </Field>
//             )}
//           />
//         )}
// 
//         {/* Meeting Link (if virtual) */}
//         {isVirtual && (
//           <Controller
//             name="meetingLink"
//             control={form.control}
//             render={({ field, fieldState }) => (
//               <Field data-invalid={fieldState.invalid}>
//                 <FieldLabel htmlFor="event-meeting-link">
//                   Meeting Link *
//                 </FieldLabel>
//                 <Input
//                   {...field}
//                   id="event-meeting-link"
//                   type="url"
//                   placeholder="https://meet.google.com/..."
//                   value={field.value || ''}
//                   aria-invalid={fieldState.invalid}
//                   disabled={isLoading}
//                 />
//                 <FieldDescription>
//                   Enter the full URL for the online meeting
//                 </FieldDescription>
//                 {fieldState.invalid && (
//                   <FieldError errors={[fieldState.error]} />
//                 )}
//               </Field>
//             )}
//           />
//         )}
//       </FieldGroup>
// 
//       {/* Actions */}
//       <Field orientation="horizontal" className="pt-4">
//         <Button
//           type="button"
//           variant="outline"
//           onClick={onCancel}
//           disabled={isLoading}
//         >
//           Cancel
//         </Button>
//         <Button type="submit" disabled={isLoading}>
//           {isLoading ? 'Creating...' : 'Create Event'}
//         </Button>
//       </Field>
//     </form>
//   );
// }
