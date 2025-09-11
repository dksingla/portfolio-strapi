"use client";
import { Logo1 } from "@/components/Logo1";
import { Button } from "@/components/elements/button";
import { NavbarItem } from "./navbar-item";
import { cn } from "@/lib/utils";
import { Link } from "next-view-transitions";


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

export const DesktopNavbar = ({ leftNavbarItems, rightNavbarItems, logo }: Props) => {
  return (
    <div
      className={cn(
        "w-full flex relative justify-between px-4 py-3 mx-auto"
      )}
    >
      <div className="flex flex-row gap-2 items-center">
        <Logo1 image={logo?.image} name={logo?.company} />
        
      </div>
      <div className="flex space-x-2 items-center">

        <div className="flex items-center gap-1.5">
          {leftNavbarItems.map((item) => (
            <NavbarItem href={item.URL as never} key={item.text} target={item.target}>
              {item.text}
            </NavbarItem>
          ))}
        </div>
      </div>
    </div>
  );
};
