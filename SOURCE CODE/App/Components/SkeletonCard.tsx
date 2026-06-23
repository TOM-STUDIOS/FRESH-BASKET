import React from 'react';
import { motion } from 'motion/react';

const shimmer = {
  animate: {
    backgroundPosition: ['200% 0', '-200% 0'],
  },
  transition: {
    duration: 1.8,
    repeat: Infinity,
    ease: 'linear' as const,
  },
};

export const SkeletonCard: React.FC = () => (
  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
    <motion.div
      {...shimmer}
      className="h-40 w-full"
      style={{
        background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)',
        backgroundSize: '200% 100%',
      }}
    />
    <div className="p-3 space-y-2">
      <motion.div
        {...shimmer}
        className="h-3 w-16 rounded"
        style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }}
      />
      <motion.div
        {...shimmer}
        className="h-4 w-full rounded"
        style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }}
      />
      <motion.div
        {...shimmer}
        className="h-3 w-3/4 rounded"
        style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }}
      />
      <div className="flex items-center gap-2 pt-1">
        <motion.div
          {...shimmer}
          className="h-5 w-12 rounded"
          style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }}
        />
        <motion.div
          {...shimmer}
          className="h-4 w-8 rounded"
          style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }}
        />
      </div>
      <motion.div
        {...shimmer}
        className="h-8 w-full rounded-lg mt-1"
        style={{ background: 'linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%)', backgroundSize: '200% 100%' }}
      />
    </div>
  </div>
);

export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 10 }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default SkeletonCard;
