
import type { Settings, FontOption, ColorOption, SoundOption } from './types';

export const DEFAULT_WORK_MINUTES = 25;
export const DEFAULT_BREAK_MINUTES = 5;

export const FONT_OPTIONS: FontOption[] = [
  { name: 'Iceberg', css: 'font-[Iceberg]' },
  { name: 'Bitcount Grid Double', css: 'font-[\'Bitcount_Grid_Double\']' },
  { name: 'Megrim', css: 'font-[Megrim]' },
  { name: 'Protest Guerrilla', css: 'font-[\'Protest_Guerrilla\']' },
  { name: 'Vast Shadow', css: 'font-[\'Vast_Shadow\']' },
];

export const COLOR_OPTIONS: ColorOption[] = [
  { name: 'Violet', value: '#8A2BE2' },
  { name: 'Indigo', value: '#4B0082' },
  { name: 'Blue', value: '#0000FF' },
  { name: 'Green', value: '#008000' },
  { name: 'Yellow', value: '#FFFF00' },
  { name: 'Orange', value: '#FFA500' },
  { name: 'Red', value: '#FF0000' },
  { name: 'Black', value: '#1a1a1a' },
  { name: 'White', value: '#F0F0F0' },
  { name: 'Grey', value: '#808080' },
];

export const SOUND_OPTIONS: SoundOption[] = [
    { name: 'Alarm Clock', url: 'https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg' },
    { name: 'Digital Watch', url: 'https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg' },
    { name: 'Desk Bell', url: 'https://actions.google.com/sounds/v1/alarms/desk_bell.ogg' },
];

export const DEFAULT_SETTINGS: Settings = {
  workMinutes: DEFAULT_WORK_MINUTES,
  breakMinutes: DEFAULT_BREAK_MINUTES,
  font: 'Iceberg',
  color: '#1a1a1a',
  sound: SOUND_OPTIONS[0].url,
};
