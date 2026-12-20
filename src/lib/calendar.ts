import { WEDDING } from '../data/wedding';

export function downloadWeddingCalendar(): void {
  const startUtc = '20270511T071500Z'; // 12:45 PM IST (UTC+5:30)
  const endUtc = '20270511T101500Z'; // 03:45 PM IST

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Saira and Saleem//Nikah Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:saira-saleem-nikah-20270511@mapusa.goa`,
    `DTSTAMP:20261219T000000Z`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:Nikah Ceremony — ${WEDDING.bride} & ${WEDDING.groom}`,
    `DESCRIPTION:In Sha Allah, join us for the Nikah ceremony of ${WEDDING.bride} & ${WEDDING.groom}. With best compliments from ${WEDDING.compliments.primary}, ${WEDDING.compliments.secondary}. Google Maps: ${WEDDING.venue.mapsUrl}`,
    `LOCATION:${WEDDING.venue.fullAddress}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Saira-Saleem-Nikah-11-May-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
