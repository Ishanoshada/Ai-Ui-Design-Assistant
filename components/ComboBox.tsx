import React from 'react';
import { Icon } from './Icon';

interface ComboBoxProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  disabled?: boolean;
}

const commonLabelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";
const commonInputClasses = "w-full pl-3 pr-10 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors appearance-none";

export const ComboBox: React.FC<ComboBoxProps> = ({
  id,
  label,
  value,
  onChange,
  options,
  disabled = false,
}) => {
  const dataListId = `${id}-list`;
  return (
    <div>
      <label htmlFor={id} className={commonLabelClasses}>{label}</label>
      <div className="relative">
        <input
          id={id}
          type="text"
          list={dataListId}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={commonInputClasses}
          disabled={disabled}
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <Icon name="chevron-down" className="w-5 h-5 text-gray-400" />
        </div>
        <datalist id={dataListId}>
          {options.map(option => <option key={option} value={option} />)}
        </datalist>
      </div>
    </div>
  );
};
