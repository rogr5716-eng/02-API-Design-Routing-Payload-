export const ROOMS = ['R301', 'R302', 'R401', 'R402'] as const;
export type Room = (typeof ROOMS)[number];

export type Booking = {
  id: number;
  room: Room;
  bookedBy: string;
  date: string; // รูปแบบ YYYY-MM-DD
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-15', startHour: 9, hours: 2 },
  { id: 2, room: 'R301', bookedBy: 'วิภา สุขสันต์', date: '2026-12-15', startHour: 13, hours: 3 },
  { id: 3, room: 'R302', bookedBy: 'สมชาย ใจดี', date: '2026-12-15', startHour: 8, hours: 1 },
  { id: 4, room: 'R302', bookedBy: 'นภา รุ่งเรือง', date: '2026-12-16', startHour: 10, hours: 2 },
  { id: 5, room: 'R401', bookedBy: 'วิภา สุขสันต์', date: '2026-12-16', startHour: 14, hours: 4 },
  { id: 6, room: 'R401', bookedBy: 'ธนา มั่นคง', date: '2026-12-17', startHour: 8, hours: 2 },
  { id: 7, room: 'R402', bookedBy: 'นภา รุ่งเรือง', date: '2026-12-17', startHour: 15, hours: 1 },
  { id: 8, room: 'R402', bookedBy: 'ธนา มั่นคง', date: '2026-12-18', startHour: 9, hours: 3 },
  { id: 9, room: 'R301', bookedBy: 'ปรีชา แสนดี', date: '2026-12-18', startHour: 16, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'ปรีชา แสนดี', date: '2026-12-19', startHour: 17, hours: 1 },
];
