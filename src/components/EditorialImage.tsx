import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  aspectClass?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  title,
  className = '',
  aspectClass = 'aspect-[16/9]',
  loading = 'lazy'
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#EAE8E2] via-[#F2F1ED] to-[#DFDDD5] dark:from-[#1B1F26] dark:via-[#16191E] dark:to-[#111419] flex flex-col items-center justify-center p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Newspaper className="w-7 h-7 text-[#6E6C66] dark:text-[#8E939D] mb-2" strokeWidth={1.5} />
        {title && (
          <span className="font-serif text-sm text-[#4A4945] dark:text-[#B4B8C0] max-w-xs line-clamp-2">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EAE8E2] dark:bg-[#1B1F26] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
      />
    </div>
  );
}
