import React from 'react';

/**
 * Reusable animated loading skeleton card
 */
export const CardSkeleton = () => (
  <div className="border border-neutral-200 dark:border-neutral-900 rounded-lg p-4 bg-white dark:bg-neutral-900 space-y-3.5 animate-pulse select-none">
    <div className="flex items-center gap-3">
      <div className="h-9 w-9 rounded-lg bg-neutral-200 dark:bg-neutral-800 shrink-0" />
      <div className="flex-1 space-y-1.5 min-w-0">
        <div className="h-3 w-2/3 bg-neutral-200 dark:bg-neutral-800 rounded" />
        <div className="h-2 w-1/3 bg-neutral-200 dark:bg-neutral-800 rounded" />
      </div>
    </div>
    <div className="space-y-1.5 pt-2">
      <div className="h-2.5 w-full bg-neutral-200 dark:bg-neutral-800 rounded" />
      <div className="h-2.5 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
    </div>
  </div>
);

/**
 * Reusable list table row skeleton loader
 */
export const ListSkeleton = () => (
  <div className="border border-neutral-200 dark:border-neutral-900 rounded-lg p-3 bg-white dark:bg-neutral-900 divide-y divide-neutral-100 dark:divide-neutral-850 animate-pulse select-none">
    {[1, 2, 3].map((n) => (
      <div key={n} className={`py-3 flex items-center justify-between gap-4 ${n === 1 ? 'pt-0' : ''} ${n === 3 ? 'pb-0' : ''}`}>
        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div className="h-7 w-7 rounded bg-neutral-200 dark:bg-neutral-800 shrink-0" />
          <div className="h-3 w-1/2 bg-neutral-200 dark:bg-neutral-800 rounded" />
        </div>
        <div className="h-2.5 w-16 bg-neutral-200 dark:bg-neutral-800 rounded shrink-0" />
        <div className="h-2.5 w-24 bg-neutral-200 dark:bg-neutral-800 rounded shrink-0" />
      </div>
    ))}
  </div>
);

/**
 * Reusable user profile dashboard layout skeleton
 */
export const ProfileSkeleton = () => (
  <div className="border border-neutral-200 dark:border-neutral-900 rounded-lg p-6 bg-white dark:bg-neutral-900 flex flex-col items-center gap-4 animate-pulse select-none">
    <div className="h-20 w-20 rounded-full bg-neutral-200 dark:bg-neutral-800" />
    <div className="space-y-2 w-full text-center">
      <div className="h-3.5 w-1/3 bg-neutral-200 dark:bg-neutral-800 rounded mx-auto" />
      <div className="h-2.5 w-1/2 bg-neutral-200 dark:bg-neutral-800 rounded mx-auto" />
    </div>
    <div className="w-full h-px bg-neutral-100 dark:bg-neutral-850 my-2" />
    <div className="w-full space-y-2">
      <div className="h-3 w-full bg-neutral-200 dark:bg-neutral-800 rounded" />
      <div className="h-3 w-5/6 bg-neutral-200 dark:bg-neutral-800 rounded" />
    </div>
  </div>
);
