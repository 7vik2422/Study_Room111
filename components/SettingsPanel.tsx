
import React from 'react';
import type { Settings, FontOptionName } from '../types';
import { FONT_OPTIONS, COLOR_OPTIONS, SOUND_OPTIONS } from '../constants';
import { CloseIcon } from './icons/CloseIcon';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

const SettingsInput: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <div>
    <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    {children}
  </div>
);

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose, settings, setSettings }) => {
  const handleTimeChange = (field: 'workMinutes' | 'breakMinutes', value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue > 0) {
      setSettings(prev => ({ ...prev, [field]: numValue }));
    }
  };

  const handleSelectChange = <T extends string>(field: keyof Settings, value: T) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out ${isOpen ? 'bg-black/60' : 'bg-transparent pointer-events-none'}`}>
      <div 
        className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#1e1e1e] text-white shadow-2xl transform transition-transform duration-300 ease-in-out p-6 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">Settings</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/20">
            <CloseIcon />
          </button>
        </div>

        <div className="space-y-6 flex-grow overflow-y-auto pr-2">
          <SettingsInput label="Work Duration (minutes)">
            <input
              type="number"
              value={settings.workMinutes}
              onChange={(e) => handleTimeChange('workMinutes', e.target.value)}
              className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </SettingsInput>

          <SettingsInput label="Break Duration (minutes)">
            <input
              type="number"
              value={settings.breakMinutes}
              onChange={(e) => handleTimeChange('breakMinutes', e.target.value)}
              className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </SettingsInput>

          <SettingsInput label="Timer Font">
            <select
              value={settings.font}
              onChange={(e) => handleSelectChange('font', e.target.value as FontOptionName)}
              className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {FONT_OPTIONS.map(font => (
                <option key={font.name} value={font.name}>{font.name}</option>
              ))}
            </select>
          </SettingsInput>
          
          <SettingsInput label="Background Color">
            <div className="grid grid-cols-5 gap-2">
              {COLOR_OPTIONS.map(color => (
                <button
                  key={color.name}
                  onClick={() => handleSelectChange('color', color.value)}
                  className={`w-full h-10 rounded-md transition-transform transform hover:scale-110 ${settings.color === color.value ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-800' : ''}`}
                  style={{ backgroundColor: color.value }}
                  aria-label={`Set background to ${color.name}`}
                />
              ))}
            </div>
          </SettingsInput>
          
          <SettingsInput label="Timer Sound">
            <select
              value={settings.sound}
              onChange={(e) => handleSelectChange('sound', e.target.value)}
              className="w-full bg-gray-700 border-gray-600 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {SOUND_OPTIONS.map(sound => (
                <option key={sound.name} value={sound.url}>{sound.name}</option>
              ))}
            </select>
          </SettingsInput>
        </div>
        
        <div className="mt-6">
            <button 
                onClick={onClose}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
            >
                Done
            </button>
        </div>
      </div>
    </div>
  );
};
