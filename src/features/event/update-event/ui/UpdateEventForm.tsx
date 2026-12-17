// /**
//  * Feature: Update Event - Form Component
//  */
// 
// 'use client';
// 
// import { useForm } from 'react-hook-form';
// import { zodResolver } from '@hookform/resolvers/zod';
// import {
//   updateEventRequestSchema,
//   EventType,
//   EVENT_TYPE_LABELS,
// } from '@/entities/event';
// import type { UpdateEventRequest, Event } from '@/entities/event';
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from '@/shared/ui/form';
// import { Input } from '@/shared/ui/input';
// import { Textarea } from '@/shared/ui/textarea';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/shared/ui/select';
// import { Button } from '@/shared/ui/button';
// import { Switch } from '@/shared/ui/switch';
// 
// export interface UpdateEventFormProps {
//   event: Event;
//   onSubmit: (data: UpdateEventRequest) => Promise<void>;
//   onCancel: () => void;
//   isLoading: boolean;
// }
// 
// export function UpdateEventForm({
//   event,
//   onSubmit,
//   onCancel,
//   isLoading,
// }: UpdateEventFormProps) {
//   const form = useForm<UpdateEventRequest>({
//     resolver: zodResolver(updateEventRequestSchema),
//     defaultValues: {
//       title: event.title,
//       description: event.description,
//       type: event.type,
//       startDate: event.startDate,
//       endDate: event.endDate,
//       startTime: event.startTime,
//       endTime: event.endTime,
//       isAllDay: event.isAllDay,
//       location: event.location,
//       isVirtual: event.isVirtual,
//       meetingLink: event.meetingLink,
//     },
//   });
// 
//   const isAllDay = form.watch('isAllDay');
//   const isVirtual = form.watch('isVirtual');
// 
//   const handleSubmit = form.handleSubmit(async (data) => {
//     await onSubmit(data);
//   });
// 
//   return (
//     <Form {...form}>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Title */}
//         <FormField
//           control={form.control}
//           name="title"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Event Title *</FormLabel>
//               <FormControl>
//                 <Input placeholder="Enter event title" {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
// 
//         {/* Description */}
//         <FormField
//           control={form.control}
//           name="description"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Description *</FormLabel>
//               <FormControl>
//                 <Textarea
//                   placeholder="Enter event description"
//                   rows={4}
//                   {...field}
//                 />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
// 
//         {/* Event Type */}
//         <FormField
//           control={form.control}
//           name="type"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Event Type *</FormLabel>
//               <Select onValueChange={field.onChange} defaultValue={field.value}>
//                 <FormControl>
//                   <SelectTrigger>
//                     <SelectValue placeholder="Select type" />
//                   </SelectTrigger>
//                 </FormControl>
//                 <SelectContent>
//                   {Object.values(EventType).map((type) => (
//                     <SelectItem key={type} value={type}>
//                       {EVENT_TYPE_LABELS[type]}
//                     </SelectItem>
//                   ))}
//                 </SelectContent>
//               </Select>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
// 
//         {/* Start Date */}
//         <FormField
//           control={form.control}
//           name="startDate"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>Start Date *</FormLabel>
//               <FormControl>
//                 <Input type="date" {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
// 
//         {/* End Date */}
//         <FormField
//           control={form.control}
//           name="endDate"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel>End Date *</FormLabel>
//               <FormControl>
//                 <Input type="date" {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />
// 
//         {/* All Day Toggle */}
//         <FormField
//           control={form.control}
//           name="isAllDay"
//           render={({ field }) => (
//             <FormItem className="flex items-center justify-between rounded-lg border p-3">
//               <div>
//                 <FormLabel>All Day Event</FormLabel>
//               </div>
//               <FormControl>
//                 <Switch
//                   checked={field.value}
//                   onCheckedChange={field.onChange}
//                 />
//               </FormControl>
//             </FormItem>
//           )}
//         />
// 
//         {/* Start/End Time */}
//         {!isAllDay && (
//           <div className="grid grid-cols-2 gap-4">
//             <FormField
//               control={form.control}
//               name="startTime"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Start Time</FormLabel>
//                   <FormControl>
//                     <Input type="time" {...field} value={field.value || ''} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
// 
//             <FormField
//               control={form.control}
//               name="endTime"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>End Time</FormLabel>
//                   <FormControl>
//                     <Input type="time" {...field} value={field.value || ''} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//           </div>
//         )}
// 
//         {/* Virtual Toggle */}
//         <FormField
//           control={form.control}
//           name="isVirtual"
//           render={({ field }) => (
//             <FormItem className="flex items-center justify-between rounded-lg border p-3">
//               <div>
//                 <FormLabel>Virtual Event</FormLabel>
//               </div>
//               <FormControl>
//                 <Switch
//                   checked={field.value}
//                   onCheckedChange={field.onChange}
//                 />
//               </FormControl>
//             </FormItem>
//           )}
//         />
// 
//         {/* Location */}
//         {!isVirtual && (
//           <FormField
//             control={form.control}
//             name="location"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Location</FormLabel>
//                 <FormControl>
//                   <Input
//                     placeholder="Enter event location"
//                     {...field}
//                     value={field.value || ''}
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//         )}
// 
//         {/* Meeting Link */}
//         {isVirtual && (
//           <FormField
//             control={form.control}
//             name="meetingLink"
//             render={({ field }) => (
//               <FormItem>
//                 <FormLabel>Meeting Link *</FormLabel>
//                 <FormControl>
//                   <Input
//                     type="url"
//                     placeholder="https://meet.google.com/..."
//                     {...field}
//                     value={field.value || ''}
//                   />
//                 </FormControl>
//                 <FormMessage />
//               </FormItem>
//             )}
//           />
//         )}
// 
//         {/* Actions */}
//         <div className="flex justify-end gap-3 pt-4">
//           <Button type="button" variant="outline" onClick={onCancel}>
//             Cancel
//           </Button>
//           <Button type="submit" disabled={isLoading}>
//             {isLoading ? 'Updating...' : 'Update Event'}
//           </Button>
//         </div>
//       </form>
//     </Form>
//   );
// }
