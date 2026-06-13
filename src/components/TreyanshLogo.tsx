import React from "react";

interface TreyanshLogoProps {
  className?: string;
  hideText?: boolean;
  lightBackground?: boolean;
}

export default function TreyanshLogo({ className = "h-12", hideText = false, lightBackground = true }: TreyanshLogoProps) {
  // Direct Google Drive image content URL for file ID: 1xBuk-HRTWZNomnOzWEf5Q5yr1sMoqzrr
  const logoUrl = "https://lh3.googleusercontent.com/d/1xBuk-HRTWZNomnOzWEf5Q5yr1sMoqzrr";

  return (
    <div className={`flex items-center select-none ${className}`}>
      <img
        src={logoUrl}
        alt="Treyansh Construction & Interior"
        referrerPolicy="no-referrer"
        className="h-full w-auto object-contain max-h-full"
      />
    </div>
  );
}

