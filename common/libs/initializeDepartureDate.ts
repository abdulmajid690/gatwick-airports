import moment from 'moment';

export default function initializeDepartureDate(departure: string) {
  if (departure.length) {
    return departure;
  }
  return moment().set('hours', 12)
.set('minutes', 0)
.format('yyyy-MM-DD hh:mm');
}
