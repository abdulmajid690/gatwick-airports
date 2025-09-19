import {useState} from 'react';
import moment from 'moment';

const defaultFormat = 'yyyy-MM-DD HH:mm';

export type GetDateTime = {
  getDateByFormat: (value: string) => string;
  getDateObj: (value: void) => Date;
  getTimeByFormat: (value: string) => string;
  getState: (value: void) => string;
};

export type SetDateTime = {
  setDate: (value: Date) => void;
  setDateTimeString: (value: string | string[]) => void;
  setTime: (value: string) => void;
  addDays: (value: number) => void;
};

function useDateTime(dateTime: string | string[]) {
  const dateTimeStr = Array.isArray(dateTime) ? dateTime[0] : dateTime;
  const d = dateTimeStr.length
    ? dateTimeStr
    : moment().set('hour', 12).set('minutes', 0).format(defaultFormat);

  const [state, setState] = useState(d);
  const getDateTime: GetDateTime = {
    getDateByFormat: (format) => {
      return moment(state).format(format);
    },
    getDateObj: () => {
      return moment(state).toDate();
    },
    getTimeByFormat: (format) => {
      return moment(state).format(format);
    },
    getState: () => {
      return state;
    },
  };
  const setDateTime: SetDateTime = {
    setTime: (time) => {
      const [hours, minutes] = time.split(':');
      setState(
        moment(state)
          .set('hours', parseInt(hours))
          .set('minutes', parseInt(minutes))
          .format(defaultFormat),
      );
    },
    setDate: (date) => {
      const [year, month, day] = [
        date.getFullYear(),
        date.getMonth(),
        date.getDate(),
      ];
      setState(
        moment(state)
          .set('years', year)
          .set('months', month)
          .set('date', day)
          .format(defaultFormat),
      );
    },
    setDateTimeString: (dateTime) => {
      setState(Array.isArray(dateTime) ? dateTime[0] : dateTime);
    },
    addDays: (days) => {
      setState(moment(state).add(days, 'days').format(defaultFormat));
    },
  };
  return [getDateTime, setDateTime] as const;
}

export default useDateTime;
