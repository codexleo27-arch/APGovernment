import React from 'react';
export const AP_GOVT_EMBLEM_URL =
  'https://upload.wikimedia.org/wikipedia/commons/f/f4/Emblem_of_Andhra_Pradesh.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original';

interface APGovtLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'circular' | 'rounded' | 'plain';
  showBorder?: boolean;
}

const sizeClasses = {
  xs: 'w-7 h-7 min-w-[28px]',
  sm: 'w-9 h-9 min-w-[36px]',
  md: 'w-11 h-11 min-w-[44px]',
  lg: 'w-14 h-14 min-w-[56px]',
  xl: 'w-20 h-20 min-w-[80px]',
};

export const APGovtLogo: React.FC<APGovtLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'circular',
  showBorder = true,
}) => {
  const shapeClass =
    variant === 'circular'
      ? 'rounded-full'
      : variant === 'rounded'
      ? 'rounded-xl'
      : '';

  const borderClass = showBorder
    ? 'border border-amber-400/60 shadow-sm ring-1 ring-emerald-800/20'
    : '';

  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden flex-shrink-0 bg-white ${sizeClasses[size]} ${shapeClass} ${borderClass} ${className}`}
    >
      <img
        src={AP_GOVT_EMBLEM_URL}
        alt="Official Andhra Pradesh State Emblem (ఆంధ్రప్రదేశ్ ప్రభుత్వం)"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain p-0.5"
        loading="eager"
      />
    </div>
  );
};
