/**
 * Feature: Create Project - Create Project Button
 */

'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/shared/ui/button';
import { Plus } from 'lucide-react';

export interface CreateProjectButtonProps {
  variant?: 'default' | 'outline';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export function CreateProjectButton({
  variant = 'default',
  size = 'default',
  className,
}: CreateProjectButtonProps) {
  const router = useRouter();

  const handleClick = () => {
    router.push('/projects/add');
  };

  return (
    <Button
      onClick={handleClick}
      variant={variant}
      size={size}
      className={className}
    >
      <Plus className="mr-2 h-4 w-4" />
      Create Project
    </Button>
  );
}
