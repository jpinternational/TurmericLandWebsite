'use client';

import { cn } from '@/lib/utils';
import { NavigationMenu, NavigationMenuList, NavigationMenuItem } from '@radix-ui/react-navigation-menu';
import { Popover, PopoverTrigger, PopoverContent } from '@radix-ui/react-popover';
import * as React from 'react';
import { useRef, useState, useEffect } from 'react';
import { Button } from '../../button';
import { Drawer, DrawerContent, DrawerTrigger, DrawerClose, DrawerHeader, DrawerTitle } from '../../drawer';
import Image from 'next/image';
import Link from "next/link";
import { X } from 'lucide-react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { useAnnouncement } from '@/components/announcement-banner';

// --- Logo ---
const Logo = (props: React.SVGAttributes<SVGElement>) => {
  return (
    <Image
      src="/Images/Turmericland Logo.png"
      className="w-[40px]"
      width={25}
      height={25}
      alt="Logo"
    />
  );
};

// --- Hamburger Icon ---
const HamburgerIcon = ({ className, ...props }: React.SVGAttributes<SVGElement>) => (
  <svg
    className={cn('pointer-events-none', className)}
    width={16}
    height={16}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M4 12L20 12"
      className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
    />
    <path
      d="M4 12H20"
      className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
    />
    <path
      d="M4 12H20"
      className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
    />
  </svg>
);

// --- Types ---
export interface Navbar01NavLink {
  href: string;
  label: string;
  active?: boolean;
}

export interface Navbar01Props extends Omit<HTMLMotionProps<"header">, "logo"> {
  logo?: React.ReactNode;
  logoHref?: string;
  navigationLinks?: Navbar01NavLink[];
  ctaText?: string;
  onCtaClick?: () => void;
}

// --- Default Links ---
const defaultNavigationLinks: Navbar01NavLink[] = [
  { href: '/', label: 'Home', active: true },
  { href: '#products', label: 'Products' },
  { href: '#aboutus', label: 'About Us' },
  { href: '#quality', label: 'Quality' },
];

// --- Navbar Component ---
export const Navbar01 = React.forwardRef<HTMLElement, Navbar01Props>(
  (
    {
      className,
      logo = <Logo />,
      logoHref, // Destructure to prevent spreading onto motion.header
      navigationLinks = defaultNavigationLinks,
      ctaText = 'Request a Quote',
      onCtaClick,
      ...props
    },
    ref
  ) => {
    const containerRef = useRef<HTMLElement>(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [bannerHeight, setBannerHeight] = useState(0);

    // Get announcement state to offset navbar below the banner
    let announcementVisible = false;
    try {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const { isVisible } = useAnnouncement();
      announcementVisible = isVisible;
    } catch {
      // Context not available (e.g. on admin pages)
    }

    useEffect(() => {
      const updateBannerHeight = () => {
        // The banner is fixed at top-0; measure its height dynamically
        const banner = document.querySelector('[data-announcement-banner]') as HTMLElement;
        setBannerHeight(banner ? banner.offsetHeight : 0);
      };
      updateBannerHeight();
      window.addEventListener('resize', updateBannerHeight);
      return () => window.removeEventListener('resize', updateBannerHeight);
    }, [announcementVisible]);

    useEffect(() => {
      const handleScroll = () => {
        setScrolled(window.scrollY > 20);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Smooth scroll handler — uses Lenis if available, falls back to native
    const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith('#')) return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      // @ts-ignore — lenis attaches itself to window
      const lenis = window.__lenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.4, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const combinedRef = React.useCallback((node: HTMLElement | null) => {
      containerRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    }, [ref]);

    return (
      <div className="row">
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          ref={combinedRef}
          style={{ top: announcementVisible ? bannerHeight : 0 }}
          className={cn(
            'fixed top-0 left-0 right-0 z-[60] w-full transition-all duration-300 px-4 md:px-8',
            scrolled
              ? 'bg-white/70 backdrop-blur-xl border-b border-gray-100 py-0 shadow-sm'
              : 'bg-transparent py-2',
            className
          )}
          {...props}
        >
          <div className="container mx-auto grid py-1 max-w-screen-2xl grid-cols-3 items-center">
            {/* --- Left: Logo --- */}
            <div className="flex items-center gap-2 col-start-1">
              <Link
                href="/"
                className="flex items-center space-x-2 px-3 py-1 text-primary hover:text-primary/90 transition-colors cursor-pointer"
              >
                <div className="text-2xl">{logo}</div>
                <span className="hidden font-bold text-xl sm:inline-block primary-font">
                  Turmericland
                </span>
              </Link>
            </div>

            {/* --- Center: Nav Links --- */}
            <div className="col-start-2 hidden md:flex justify-center">
              <NavigationMenu>
                <NavigationMenuList className="flex gap-1 justify-center">
                  {navigationLinks.map((link, index) => (
                    <NavigationMenuItem key={index}>
                      <Link
                        href={link.href}
                        onClick={(e) => handleAnchorClick(e, link.href)}
                        className="inline-flex w-max items-center justify-center rounded-md px-5 py-1 min-h-[40px] text-sm font-normal text-foreground/80 cursor-pointer no-underline hover:text-[#442D00]"
                      >
                        {link.label}
                      </Link>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            {/* --- Right: CTA + Mobile Menu --- */}
            <div className="flex items-center gap-3 col-start-3 justify-end h-full">
              <div className="hidden md:flex items-center h-full">
                <Button
                  className="text-sm h-12 font-medium px-8 rounded-full shadow-sm primary-color"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {ctaText}
                </Button>
              </div>

              {/* --- Mobile Menu Drawer --- */}
              <div className="md:hidden">
                <Drawer open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                  <DrawerTrigger asChild>
                    <button
                      aria-label="Toggle menu"
                      className="inline-flex items-center justify-center rounded-md p-2 text-primary hover:text-primary/90 focus:outline-none cursor-pointer"
                    >
                      <HamburgerIcon />
                    </button>
                  </DrawerTrigger>
                  <DrawerContent className="px-4 pb-8">
                    <DrawerHeader className="px-0 flex justify-between items-center">
                      <DrawerTitle className="text-left primary-font font-bold">Menu</DrawerTitle>
                      <DrawerClose asChild>
                        <button className="p-2 -mr-2 cursor-pointer">
                          <X className="h-5 w-5" />
                        </button>
                      </DrawerClose>
                    </DrawerHeader>
                    <div className="flex flex-col gap-1 mt-4">
                      {navigationLinks.map((link, index) => (
                        <Link
                          key={index}
                          href={link.href}
                          onClick={(e) => { handleAnchorClick(e, link.href); setIsMobileMenuOpen(false); }}
                          className="flex items-center w-full rounded-lg px-4 py-4 text-base font-medium text-foreground/80 hover:bg-gray-50 active:bg-gray-100 transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-8">
                      <Button
                        size="lg"
                        className="w-full text-base font-medium h-14 rounded-full primary-color"
                        onClick={(e) => {
                          e.preventDefault();
                          setIsMobileMenuOpen(false);
                          document.getElementById('contactus')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                      >
                        {ctaText}
                      </Button>
                    </div>
                  </DrawerContent>
                </Drawer>
              </div>
            </div>
          </div>
        </motion.header>
      </div>
    );
  }
);

Navbar01.displayName = 'Navbar01';

export { Logo, HamburgerIcon };