import { useState } from 'react';

interface NavItem {
  URL: string;
  text: string;
  target?: string;
}

interface Props {
  leftNavbarItems: NavItem[];
  rightNavbarItems: NavItem[];
}

export const MobileNavbarClient = ({
  leftNavbarItems,
  rightNavbarItems,
}: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-white text-3xl p-2 hover:bg-neutral-800 rounded-md transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? '✕' : '☰'}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 top-[80px] bg-customBg z-40 flex flex-col items-center pt-8 gap-4">
          {leftNavbarItems.map((navItem, idx) => (
            <a
              key={`link-${idx}`}
              href={navItem.URL}
              target={navItem.target}
              className="text-white text-lg hover:text-customRed transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              {navItem.text}
            </a>
          ))}
          <a
            href="https://appt.link/deepak/30-minute-meeting"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-customBg px-6 py-3 rounded-lg font-semibold text-base hover:bg-gray-100 transition-colors mt-4"
          >
            Schedule a Meeting
          </a>
        </div>
      )}
    </>
  );
};
