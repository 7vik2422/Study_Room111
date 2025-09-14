
export type TimerMode = 'work' | 'break';

export type FontOptionName = 'Iceberg' | 'Bitcount Grid Double' | 'Megrim' | 'Protest Guerrilla' | 'Vast Shadow';

export interface FontOption {
  name: FontOptionName;
  css: string;
}

export interface ColorOption {
  name: string;
  value: string;
}

export interface SoundOption {
  name: string;
  url: string;
}

export interface Settings {
  workMinutes: number;
  breakMinutes: number;
  font: FontOptionName;
  color: string;
  sound: string;
}
