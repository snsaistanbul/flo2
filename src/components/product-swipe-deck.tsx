"use client";

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { usePersona } from '@/context/persona-context';
import { ProductCard } from './product-card';
import { ProductOverlay } from './product-overlay';
import type { Product } from '@/lib/types';
import { Button } from './ui/button';
import { RotateCcw } from 'lucide-react';

const MAX_CARDS_VISIBLE = 3;

export default function ProductSwipeDeck() {
  const { sortedProducts, adjustWeightForLikedProduct } = usePersona();
  const [deckProducts, setDeckProducts] = useState<Product[]>([]);
  const [viewedProductIds, setViewedProductIds] = useState<Set<string>>(new Set());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    // Initialize deck with products not yet viewed
    const initialDeck = sortedProducts.filter(p => !viewedProductIds.has(p.id));
    setDeckProducts(initialDeck.slice(0, 10)); // Load first 10
  }, [sortedProducts, viewedProductIds]);
  
  const handleSwipe = (productId: string, direction: 'left' | 'right') => {
    const swipedProduct = deckProducts.find(p => p.id === productId);
    if (!swipedProduct) return;

    if (direction === 'right') {
      adjustWeightForLikedProduct(swipedProduct.personaId);
    }
    
    // Mark as viewed and remove from current deck
    setViewedProductIds(prev => new Set(prev).add(productId));
    setDeckProducts(prev => prev.filter(p => p.id !== productId));
  };
  
  const handleCardClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleReset = () => {
    setViewedProductIds(new Set());
    setDeckProducts(sortedProducts.slice(0, 10));
  };
  
  const visibleCards = deckProducts.slice(0, MAX_CARDS_VISIBLE).reverse();

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      <div className="relative w-full max-w-sm h-[70dvh] max-h-[600px] mt-8">
        <AnimatePresence>
          {visibleCards.length > 0 ? (
            visibleCards.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                onSwipe={(direction) => handleSwipe(product.id, direction)}
                onClick={() => handleCardClick(product)}
                active={index === visibleCards.length - 1}
                priority={index >= visibleCards.length - 2}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-4 bg-card rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold font-headline">That's all for now!</h3>
                <p className="text-muted-foreground mt-2">You've seen all the products for your persona. Come back later for more!</p>
                <Button onClick={handleReset} className="mt-6">
                    <RotateCcw className="mr-2 h-4 w-4" /> Start Over
                </Button>
            </div>
          )}
        </AnimatePresence>
      </div>

      <ProductOverlay
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onOpenChange={(open) => !open && setSelectedProduct(null)}
      />
    </div>
  );
}
