'use client';

import { Link } from 'next-view-transitions';

import { NavbarItem } from './navbar-item';
import { Button } from '@/components/elements/button';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import AppointletButton from '@/components/AppointletButton';


type Props = {
  leftNavbarItems: {
    URL: string;
    text: string;
    target?: string;
  }[];
  rightNavbarItems: {
    URL: string;
    text: string;
    target?: string;
  }[];
  logo: any;
};

export const DesktopNavbar = ({
  leftNavbarItems,
  rightNavbarItems,
  logo,
}: Props) => {
  return (
    <div
      className={cn('w-full flex relative justify-between px-4 py-3 mx-auto')}
    >
      <div className="flex flex-row gap-2 items-center">
        <Logo image={logo?.image} name={logo?.company} />
      </div>
      <div className="flex space-x-6 items-center">
        <div className="flex items-center gap-1.5">
          {leftNavbarItems.map((item) => (
            <NavbarItem
              href={item.URL as never}
              key={item.text}
              target={item.target}
            >
              {item.text}
            </NavbarItem>
          ))}
        </div>
        <AppointletButton
          name="Schedule a Meeting"
          schedulingUrl="https://appt.link/deepak/30-minute-meeting"
          className="bg-white text-customBg p-3 rounded-lg font-serif font-semibold text-base hover:bg-gray-100 transition-colors duration-200 flex items-center gap-3"
        />
      </div>
    </div>
  );
};
