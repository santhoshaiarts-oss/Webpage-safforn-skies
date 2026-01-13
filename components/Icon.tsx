import React from 'react';
import { 
  Sun, Train, Milestone, ShoppingBag, MapPin, Lock, X, ArrowDown, 
  Check, Waves, Cloud, Flower2, Dumbbell, Film, Laptop, MessageCircle, 
  Phone, Calendar, Download, Menu
} from 'lucide-react';

export const IconMap: Record<string, React.ElementType> = {
  Sun, Train, Milestone, ShoppingBag, MapPin, Lock, X, ArrowDown, 
  Check, Waves, Cloud, Flower2, Dumbbell, Film, Laptop, MessageCircle, 
  Phone, Calendar, Download, Menu
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, className = "" }) => {
  const IconComponent = IconMap[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} className={className} />;
};
