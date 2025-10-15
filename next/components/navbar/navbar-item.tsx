'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode, useMemo } from 'react';

import { cn } from '@/lib/utils';

type Props = {
  href: string;
  children: ReactNode;
  active?: boolean;
  className?: string;
  target?: string;
};

export function NavbarItem({
  children,
  href,
  active,
  target,
  className,
}: Props) {
  const pathname = usePathname();
  
  // Memoize the active state calculation to prevent unnecessary re-renders
  const isActive = useMemo(() => {
    return active || (pathname && pathname.includes(href));
  }, [active, pathname, href]);

  return (
    <Link
      href={href}
      className={cn(
        'flex items-center justify-center text-sm leading-[110%] px-4 py-2 rounded-md hover:bg-neutral-800 hover:text-white/80 text-white hover:shadow-[0px_1px_0px_0px_var(--neutral-600)_inset] transition-colors duration-100',
        isActive && 'bg-transparent text-white',
        className
      )}
      target={target}
      prefetch={true}
      replace={false}
      // Disable view transitions for instant navigation
      data-no-transition="true"
    >
      {children}
    </Link>
  );
}
