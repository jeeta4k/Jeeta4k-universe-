'use client';

import Image from 'next/image';
import Link from 'next/link';

interface ProfileFrameProps {
  src?: string;
  alt: string;
  verified?: boolean;
  premium?: boolean;
  premiumType?: 'gold' | 'crimson';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  href?: string;
}

const sizeClasses = {
  sm: 'w-12 h-12',
  md: 'w-20 h-20',
  lg: 'w-32 h-32',
  xl: 'w-48 h-48',
};

export function ProfileFrame({
  src = '/placeholder-avatar.png',
  alt,
  verified = false,
  premium = false,
  premiumType = 'gold',
  size = 'md',
  className = '',
  href,
}: ProfileFrameProps) {
  const frameClasses = `
    profile-frame
    ${sizeClasses[size]}
    ${verified ? 'profile-frame-verified' : ''}
    ${premium && premiumType === 'gold' ? 'profile-frame-premium' : ''}
    ${premium && premiumType === 'crimson' ? 'profile-frame-premium-crimson' : ''}
    ${className}
  `;

  const imageElement = (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
      />
      {verified && (
        <div className="absolute top-1 right-1 w-6 h-6 bg-crimson rounded-full flex items-center justify-center text-white text-xs font-bold">
          ✓
        </div>
      )}
      {premium && (
        <div className="absolute top-1 left-1 w-6 h-6 bg-vault-gold rounded-full flex items-center justify-center text-forbidden-black text-xs font-bold">
          ⭐
        </div>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={frameClasses}>
        {imageElement}
      </Link>
    );
  }

  return <div className={frameClasses}>{imageElement}</div>;
}
