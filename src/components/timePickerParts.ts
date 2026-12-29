export type TimePickerLabels = {
  caption: string;
  now: string;
  hours: string;
  minutes: string;
  am: string;
  pm: string;
};

export type TimePickerProps = {
  value: Date;
  /** Called with the same day and the newly picked time of day. */
  onChange: (value: Date) => void;
  labels: TimePickerLabels;
};

const twoDigits = (value: number) => String(value).padStart(2, '0');

export const TIME_PICKER_HOURS = Array.from({ length: 12 }, (_, i) => twoDigits(i + 1));
export const TIME_PICKER_MINUTES = Array.from({ length: 60 }, (_, i) => twoDigits(i));

/** The 12-hour reading of a time, and the changes a picker can make to it. */
export function timeControls({ value, onChange }: Pick<TimePickerProps, 'value' | 'onChange'>) {
  const hour24 = value.getHours();
  const isPm = hour24 >= 12;
  const hour12 = hour24 % 12 || 12;
  const minute = value.getMinutes();

  const change = (hours: number, minutes: number) => {
    const next = new Date(value);
    next.setHours(hours, minutes);
    onChange(next);
  };

  return {
    isPm,
    hourIndex: hour12 - 1,
    minuteIndex: minute,
    clock: `${twoDigits(hour12)}:${twoDigits(minute)}`,
    selectHour: (index: number) => change(((index + 1) % 12) + (isPm ? 12 : 0), minute),
    selectMinute: (index: number) => change(hour24, index),
    selectPeriod: (pm: boolean) => change((hour12 % 12) + (pm ? 12 : 0), minute),
    selectNow: () => {
      const now = new Date();
      const next = new Date(value);
      next.setHours(now.getHours(), now.getMinutes(), 0, 0);
      onChange(next);
    },
  };
}
