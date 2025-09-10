'use client';
import type { Sector } from '@/lib/sectors';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from './ui/badge';
import { CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

interface SectorDetailDialogProps {
  sector: Sector | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function SectorDetailDialog({ sector, isOpen, onOpenChange }: SectorDetailDialogProps) {
  if (!sector) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl p-0">
        <div className="relative h-64 w-full">
            <Image 
                src={sector.image}
                alt={sector.title}
                fill
                className="object-cover rounded-t-lg"
                data-ai-hint={sector.aiHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-center gap-4">
                <div className="bg-primary/80 backdrop-blur-sm p-3 rounded-lg border border-primary-foreground/20">
                    <sector.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <DialogTitle className="text-3xl font-bold text-white tracking-tight">{sector.title}</DialogTitle>
            </div>
        </div>
        <div className="p-6">
            <DialogDescription className="text-base mb-6">
                {sector.description}
            </DialogDescription>
        
            <div>
            <h4 className="font-semibold mb-4 text-foreground">Key Services & Capabilities:</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {sector.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{detail}</span>
                </li>
                ))}
            </ul>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
