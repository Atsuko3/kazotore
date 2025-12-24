// components/calendar/Calendar.tsx
'use client';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

import { activities, users } from '@/mocks/calendarData';

const Calendar = () => {
  const events = activities.map((activity) => {
    const user = users.find((u) => u.id === activity.user_id);

    return {
      title: `${user?.name} ${activity.point}pt`,
      start: activity.date,
      backgroundColor: user?.color,
    };
  });

  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      events={events}
      height="auto"
    />
  );
};

export default Calendar;
