"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { ThumbsUp, ThumbsDown } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSwipe: (direction: 'left' | 'right') => void;
  onClick: () => void;
  active: boolean;
  priority: boolean;
}

const SWIPE_THRESHOLD = 80;

export function ProductCard({ product, onSwipe, onClick, active, priority }: ProductCardProps) {
  const x = useMotionValue(0);
  const [constrained, setConstrained] = useState(true);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-SWIPE_THRESHOLD, 0, SWIPE_THRESHOLD], [0, 1, 0]);
  const likeOpacity = useTransform(x, [10, SWIPE_THRESHOLD], [0, 1]);
  const nopeOpacity = useTransform(x, [-SWIPE_THRESHOLD, -10], [1, 0]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: any) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      setDirection('right');
      setConstrained(false);
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      setDirection('left');
      setConstrained(false);
    }
  };

  useEffect(() => {
    if (direction) {
      const timer = setTimeout(() => onSwipe(direction), 100);
      return () => clearTimeout(timer);
    }
  }, [direction, onSwipe]);


  return (
    <motion.div
      className="absolute w-full h-full cursor-grab"
      style={{ x }}
      drag={active ? "x" : false}
      dragConstraints={constrained ? { left: 0, right: 0, top: 0, bottom: 0 } : false}
      onDragEnd={handleDragEnd}
      animate={direction ? { x: direction === 'right' ? 300 : -300, opacity: 0 } : {}}
      transition={direction ? { duration: 0.3 } : { type: 'spring', stiffness: 300, damping: 30 }}
      onClick={(e) => {
        // Only trigger click if not dragged
        if (x.get() === 0) {
            onClick();
        }
      }}
    >
      <Card className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl">
        <Image
          src={product.image.imageUrl}
          alt={product.name}
          fill
          priority={priority}
          className="object-cover pointer-events-none"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint={product.image.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
        <CardContent className="absolute bottom-0 left-0 p-6 text-white pointer-events-none">
          <h3 className="text-2xl font-bold font-headline">{product.name}</h3>
          <p className="text-lg">${product.price.toFixed(2)}</p>
        </CardContent>

        {active && (
          <>
            <motion.div 
              className="absolute top-12 right-8 text-green-400"
              style={{ opacity: likeOpacity }}
            >
              <ThumbsUp size={80} className="border-4 border-green-400 rounded-full p-2" />
            </motion.div>
            <motion.div 
              className="absolute top-12 left-8 text-red-400"
              style={{ opacity: nopeOpacity }}
            >
              <ThumbsDown size={80} className="border-4 border-red-400 rounded-full p-2" />
            </motion.div>
          </>
        )}
      </Card>
    </motion.div>
  );
}
