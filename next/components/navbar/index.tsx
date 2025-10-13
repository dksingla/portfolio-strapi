'use client';

import { DesktopNavbar } from './desktop-navbar';
import { MobileNavbar } from './mobile-navbar';

export function Navbar({ data }: { data: any }) {
  const navbarData = data;

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-customBg px-2 lg:px-40">
      <div className="hidden lg:block w-full">
        {navbarData?.left_navbar_items && (
          <DesktopNavbar
            leftNavbarItems={navbarData.left_navbar_items}
            rightNavbarItems={navbarData.right_navbar_items}
            logo={navbarData.logo}
          />
        )}
      </div>
      <div className="flex h-full w-full items-center lg:hidden">
        {navbarData?.left_navbar_items && (
          <MobileNavbar
            leftNavbarItems={navbarData.left_navbar_items}
            rightNavbarItems={navbarData.right_navbar_items}
            logo={navbarData.logo}
          />
        )}
      </div>
    </nav>
  );
}
