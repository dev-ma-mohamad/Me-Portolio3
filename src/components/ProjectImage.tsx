import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface ProjectImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ProjectImage({
  src,
  alt,
  title,
  className = 'h-full w-full object-cover',
  loading = 'lazy',
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B142C] via-[#0F1E42] to-[#080808] p-6 text-center text-white"
      >
        <Code2 className="h-8 w-8 text-emerald-400" aria-hidden="true" />
        <span className="font-display text-lg font-semibold tracking-tight">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
