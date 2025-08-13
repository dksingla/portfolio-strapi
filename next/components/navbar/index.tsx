"use client";
import { DesktopNavbar } from "./desktop-navbar";
import { MobileNavbar } from "./mobile-navbar";
import { motion } from "framer-motion";


export function Navbar({ data }: { data: any }) {
  
  

  const navbarData = data 

  return (
    <motion.nav
      className="max-w-7xl fixed top-4 mx-auto inset-x-0 z-50 w-[95%] lg:w-full"
    >
      <div className="hidden lg:block w-full">
        {navbarData?.left_navbar_items && (
          <DesktopNavbar leftNavbarItems={navbarData.left_navbar_items} rightNavbarItems={navbarData.right_navbar_items} logo={navbarData.logo} />
        )}
      </div>
      <div className="flex h-full w-full items-center lg:hidden">
        {navbarData?.left_navbar_items && (
          <MobileNavbar leftNavbarItems={navbarData.left_navbar_items} rightNavbarItems={navbarData.right_navbar_items} logo={navbarData.logo} />
        )}
      </div>
    </motion.nav>
  );
}