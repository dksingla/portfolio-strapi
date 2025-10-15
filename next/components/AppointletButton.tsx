'use client';

import React, { useEffect, useState } from 'react';

interface AppointletButtonProps {
  name: string;
  schedulingUrl: string;
  className?: string;
  children?: React.ReactNode;
  onBookingComplete?: (bookingData: any) => void;
  onBookingCancel?: () => void;
}

const AppointletButton: React.FC<AppointletButtonProps> = ({
  name,
  schedulingUrl,
  className = 'bg-customblue text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-customblue/90 transition-colors duration-200 focus:ring-2 focus:ring-customblue focus:ring-offset-2 outline-none flex items-center gap-2',
  children,
  onBookingComplete,
  onBookingCancel,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [appointletLoaded, setAppointletLoaded] = useState(false);

  // Appointlet integration
  useEffect(() => {
    // Dynamically import Appointlet
    const loadAppointlet = async () => {
      try {
        // Import the Appointlet library dynamically
        const AppointletModule = await import('@appointlet/appointlet.js');
        const Appointlet = AppointletModule.default;

        // Load CSS dynamically if not already loaded
        if (!document.querySelector('link[href*="appointlet.min.css"]')) {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href =
            'https://unpkg.com/@appointlet/appointlet.js@latest/dist/appointlet.min.css';
          document.head.appendChild(link);
        }

        // Make Appointlet available globally
        (window as any).Appointlet = Appointlet;
        setAppointletLoaded(true);
      } catch (error) {
        console.error('Failed to load Appointlet:', error);
        setAppointletLoaded(false);
      }
    };

    loadAppointlet();
  }, []);

  const handleClick = async () => {
    if (isLoading) return;

    setIsLoading(true);

    try {
      // Check if Appointlet is loaded
      if (
        typeof window !== 'undefined' &&
        (window as any).Appointlet &&
        appointletLoaded
      ) {
        const Appointlet = (window as any).Appointlet;

        // Create an instance of the Appointlet object with the provided scheduling URL
        const appointlet = new Appointlet(schedulingUrl);

        // Open the scheduling page in a modal layout
        const meetingData = await appointlet.openModal();

        if (meetingData) {
          console.log('Meeting scheduled successfully:', meetingData);
          onBookingComplete?.(meetingData);
        } else {
          console.log('Meeting scheduling was canceled');
          onBookingCancel?.();
        }
      } else {
        console.error('Appointlet not loaded yet');
        // Fallback: open in new tab
        window.open(schedulingUrl, '_blank');
      }
    } catch (error) {
      console.error('Error opening Appointlet:', error);
      // Fallback: open in new tab
      window.open(schedulingUrl, '_blank');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isLoading}
      className={`${className} ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          Loading...
        </>
      ) : (
        <>
          {children || name}
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </>
      )}
    </button>
  );
};

export default AppointletButton;
