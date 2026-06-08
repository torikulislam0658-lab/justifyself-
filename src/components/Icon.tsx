import React from 'react';
import * as Lucide from 'lucide-react';

interface IconProps extends React.ComponentProps<'svg'> {
  name: string;
  className?: string;
  size?: number;
}

export default function Icon({ name, className = '', size = 20, ...props }: IconProps) {
  const LucideIcon = (Lucide as Record<string, React.ComponentType<any>>)[name];
  
  if (!LucideIcon) {
    // Fallback to a default book icon if specified name is missing
    return <Lucide.BookOpen className={className} size={size} {...props} />;
  }
  
  return <LucideIcon className={className} size={size} {...props} />;
}
