import React from 'react';

interface SidebarProps {
  options: string[];
  selected: string;
  setSelected: (option: string) => void;
}

const ClientSidebar = ({ options, selected, setSelected }: SidebarProps) => {
  return (
    <div className="p-5 md:w-64 md:h-screen w-full">
      <ul>
        {options.map((option) => (
          <li
            key={option}
            className={`p-4 text-white cursor-pointer rounded-md ${
              selected === option ? 'shadow-md shadow-neutral-600 border-b-2 border-neutral-900' : 'shadow-none'
            }`}
            onClick={() => setSelected(option)}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ClientSidebar;
