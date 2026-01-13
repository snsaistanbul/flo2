"use client";

import Image from 'next/image';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';

interface ProductOverlayProps {
  product: Product | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductOverlay({ product, isOpen, onOpenChange }: ProductOverlayProps) {
  const { toast } = useToast();

  const handleAddToCart = () => {
    if (product) {
      toast({
        title: "Added to Cart!",
        description: `${product.name} has been added to your cart.`,
      });
      onOpenChange(false);
    }
  };

  if (!product) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="rounded-t-2xl max-h-[90dvh] flex flex-col">
        <SheetHeader className="text-left">
          <SheetTitle className="text-2xl font-headline">{product.name}</SheetTitle>
          <SheetDescription className="text-lg text-primary">${product.price.toFixed(2)}</SheetDescription>
        </SheetHeader>
        <div className="relative aspect-[3/4] rounded-lg overflow-hidden my-4 flex-shrink-0">
          <Image
            src={product.image.imageUrl}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 500px"
            data-ai-hint={product.image.imageHint}
          />
        </div>
        <SheetFooter className="mt-auto">
          <Button size="lg" className="w-full" onClick={handleAddToCart}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
