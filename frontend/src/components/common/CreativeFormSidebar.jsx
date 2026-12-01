import React from 'react';
import { clsx } from 'clsx';

/**
 * CreativeFormSidebar
 * Reusable left-hand visual header panel matching the isometric 3D pedestal reference:
 * - Soft theme-adaptive pastel gradient background with subtle floating cubes & wave glow
 * - 3D glassmorphic pedestal holding the form's icon badge
 * - Bold display title & concise subtitle
 */
const CreativeFormSidebar = ({
    icon: Icon,
    title,
    subtitle,
    badge,
    children,
    className,
}) => {
    const isLgSplit = className?.includes('lg:w-');

    return (
        <div
            className={clsx(
                "relative overflow-x-hidden overflow-y-auto flex flex-col justify-center p-4 sm:p-5 md:p-6 lg:p-8 select-none shrink-0",
                "bg-gradient-to-br from-primary-100/90 via-primary-50/75 to-emerald-100/80",
                "dark:from-primary-950/75 dark:via-[#0c101c] dark:to-emerald-950/55",
                isLgSplit
                    ? "border-b lg:border-b-0 lg:border-r border-primary-200/60 dark:border-white/10"
                    : "border-b md:border-b-0 md:border-r border-primary-200/60 dark:border-white/10",
                className
            )}
        >
            {/* Ambient background glow & subtle diagonal wave */}
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-primary-300/30 dark:bg-primary-500/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -right-16 w-72 h-72 rounded-full bg-emerald-300/30 dark:bg-emerald-500/15 blur-3xl pointer-events-none" />
            <div
                className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-tr from-primary-200/35 via-transparent to-emerald-200/25 dark:from-primary-800/15 dark:to-emerald-800/10 pointer-events-none"
                style={{ clipPath: 'polygon(0 45%, 100% 10%, 100% 100%, 0% 100%)' }}
            />

            <div className="relative z-10 flex flex-col items-start">
                {/* Top optional badge */}
                {badge && (
                    <span className="mb-2.5 md:mb-5 inline-flex items-center gap-1.5 px-2.5 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider font-mono bg-white/80 dark:bg-white/10 text-primary-700 dark:text-primary-300 border border-primary-200/70 dark:border-white/15 shadow-2xs backdrop-blur-md">
                        {badge}
                    </span>
                )}

                {/* Desktop/Tablet Full 3D Isometric Pedestal Illustration */}
                <div className={clsx("w-full mb-5 items-center justify-center", isLgSplit ? "hidden lg:flex" : "hidden md:flex")}>
                    <div className="relative w-44 h-40 flex items-center justify-center">
                        {/* Floating mini decorative cubes */}
                        <div className="absolute top-3 left-2 w-4 h-4 rounded-md bg-gradient-to-br from-primary-300 to-primary-500 dark:from-primary-400 dark:to-primary-700 shadow-md rotate-12 opacity-80" />
                        <div className="absolute bottom-3 left-3 w-5 h-5 rounded-md bg-gradient-to-br from-emerald-300 to-primary-400 dark:from-emerald-400 dark:to-primary-600 shadow-md -rotate-12 opacity-85" />
                        <div className="absolute bottom-4 right-3 w-4 h-4 rounded-md bg-gradient-to-br from-primary-200 to-emerald-400 dark:from-primary-500 dark:to-emerald-700 shadow-md rotate-45 opacity-80" />

                        {/* Pedestal Base Platform */}
                        <div className="relative mt-10 w-32 h-16 rounded-2xl bg-white/85 dark:bg-[#13192b]/90 border border-white dark:border-white/15 shadow-[0_18px_35px_-10px_rgb(var(--color-primary-500-rgb)/0.35)] flex items-center justify-center transform -skew-x-6">
                            <div className="w-24 h-10 rounded-xl bg-gradient-to-r from-primary-200/60 to-emerald-200/60 dark:from-primary-500/20 dark:to-emerald-500/20 blur-[1px]" />
                        </div>

                        {/* Standing Glass Card + Glowing Icon Badge */}
                        <div className="absolute top-1 w-24 h-28 rounded-2xl bg-gradient-to-b from-white/95 to-primary-50/90 dark:from-[#19223a]/95 dark:to-[#111728]/95 border border-white dark:border-white/20 shadow-[0_20px_40px_-10px_rgb(var(--color-primary-600-rgb)/0.4)] flex items-center justify-center backdrop-blur-xl">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-primary-500/35">
                                {Icon && <Icon className="w-6 h-6 stroke-[2.2]" />}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Title, Subtitle & Optional Children (Compact horizontal pedestal badge on mobile/stacked view) */}
                <div className={clsx("flex items-center gap-3.5 w-full", isLgSplit ? "lg:block" : "md:block")}>
                    <div className={clsx("shrink-0 w-12 h-12 rounded-2xl bg-white/90 dark:bg-[#19223a]/95 border border-white dark:border-white/20 shadow-md flex items-center justify-center", isLgSplit ? "lg:hidden" : "md:hidden")}>
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-500 flex items-center justify-center text-white shadow-sm">
                            {Icon && <Icon className="w-4 h-4 stroke-[2.2]" />}
                        </div>
                    </div>
                    <div className="space-y-1 md:space-y-2 w-full min-w-0">
                        <h2 className="text-lg sm:text-xl md:text-[26px] font-black tracking-tight text-slate-900 dark:text-white font-display leading-tight">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300/85 leading-relaxed">
                                {subtitle}
                            </p>
                        )}
                    </div>
                </div>
                {children && <div className="pt-2.5 md:pt-3 w-full">{children}</div>}
            </div>
        </div>
    );
};

export default CreativeFormSidebar;
