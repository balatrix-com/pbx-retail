import React, { Fragment, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBranding } from '../../context/BrandingContext';
import { useGlobalMetrics } from '../../context/GlobalMetricsContext';
import { LogOut, Activity, Sun, Moon, User, Search, Wallet, Menu as MenuIcon, X, ChevronDown } from 'lucide-react';
import { Menu as HeadlessMenu, Transition } from '@headlessui/react';
import { formatCustomerId } from '../../utils/billing.utils';
import { useTheme } from '../../context/ThemeContext';
import { getMediaUrl } from '../../utils/media.utils';
import { UserProfileModal } from '../profile';
import TopNavbar, { getRoleNavItems } from './TopNavbar';

const Header = () => {
    const { user, logout, isImpersonating, exitImpersonation } = useAuth();
    const { branding } = useBranding();
    const { balance, activeCallsCount, queueDepth, socketStatus } = useGlobalMetrics();
    const { isDark, toggleTheme } = useTheme();
    const [logoError, setLogoError] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [expandedMobileCat, setExpandedMobileCat] = useState(null);
    const location = useLocation();
    const navItems = getRoleNavItems(user?.role, user);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    // Resolve branding (User's tenant partner or domain-resolved fallback)
    const currentBranding = {
        ...branding,
        ...(user?.partner || {}),
        logoSidebar: user?.partner?.logoSidebar || branding?.logoSidebar,
        logoMain: user?.partner?.logoMain || branding?.logoMain,
        favicon: user?.partner?.favicon || branding?.favicon,
        name: user?.partner?.name || branding?.name,
    };

    return (
        <>
            <header className="w-full bg-white/95 dark:bg-[#0c0d12]/95 backdrop-blur-xl sticky top-0 z-40 border-b border-primary-200/60 dark:border-white/10 transition-all shadow-2xs">
                {/* Top Row: Brand, Company/Role Badges & Telemetry / User Controls */}
                <div className="flex h-14 w-full items-center justify-between px-3 sm:px-4 xl:px-6 gap-2 sm:gap-3 xl:gap-4">
                    {/* Left Area: Mobile Menu Toggle, Logo & Company / Role Badges */}
                    <div className="flex items-center min-w-0 max-w-[44vw] md:max-w-[34vw] lg:max-w-[36vw] xl:max-w-none shrink">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(prev => !prev)}
                            className="md:hidden mr-2 inline-flex items-center justify-center h-9 w-9 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shrink-0"
                            aria-label="Toggle Navigation Menu"
                        >
                            {mobileMenuOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
                        </button>

                        {/* Brand Logo */}
                        <Link to={user?.role === 'SUPER_ADMIN' ? '/platform' : '/dashboard'} className="flex items-center gap-2 mr-2 sm:mr-3 md:mr-4 outline-none group shrink-0">
                            {(currentBranding.logoMain || currentBranding.logoSidebar) && !logoError ? (
                                <img
                                    src={getMediaUrl(currentBranding.logoMain || currentBranding.logoSidebar)}
                                    alt={currentBranding.name}
                                    className="h-6 sm:h-7 w-auto max-w-[100px] sm:max-w-[130px] md:max-w-[160px] object-contain"
                                    onError={() => setLogoError(true)}
                                />
                            ) : (
                                <div className="flex items-center gap-1.5 sm:gap-2">
                                    <span className="h-2.5 w-2.5 rounded-full bg-primary-600 shadow-[0_0_10px_rgba(79,70,229,0.5)] shrink-0" />
                                    <span className="font-bold text-sm sm:text-base tracking-tight text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate max-w-[110px] sm:max-w-none">
                                        {currentBranding.name || 'Cloud PBX'}
                                    </span>
                                </div>
                            )}
                        </Link>

                        <div className="flex items-center gap-1.5 min-w-0">
                            <span className="hidden xs:inline-flex sm:inline-flex items-center rounded-lg bg-primary-50 dark:bg-purple-950/40 px-2 py-1 text-[10px] md:text-xs font-bold text-primary-700 dark:text-[#c084fc] ring-1 ring-inset ring-primary-600/10 dark:ring-purple-500/20 uppercase tracking-wider shadow-2xs truncate max-w-[85px] sm:max-w-[140px] md:max-w-none">
                                {user?.tenant?.name || user?.tenantId || 'No Company'}
                            </span>
                            {user?.role !== 'SUPER_ADMIN' && user?.tenant?.customerCode && (
                                <span className="hidden sm:inline-flex items-center rounded-lg bg-gray-50 dark:bg-white/5 px-2 py-1 text-[10px] md:text-xs font-mono font-bold text-gray-500 dark:text-slate-400 ring-1 ring-inset ring-gray-200 dark:ring-white/10 tracking-wider shadow-2xs">
                                    {formatCustomerId(user?.tenant?.customerCode)}
                                </span>
                            )}
                            {user?.role === 'SUPER_ADMIN' && !isImpersonating && (
                                <span className="hidden sm:inline-flex items-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 text-[10px] md:text-xs font-bold text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-indigo-600/20 uppercase tracking-wider shadow-2xs">
                                    Platform
                                </span>
                            )}
                            {user?.role && user?.role !== 'SUPER_ADMIN' && (
                                <span className="hidden md:inline-flex items-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 text-[10px] md:text-xs font-bold text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-indigo-600/20 uppercase tracking-wider shadow-2xs">
                                    {user.role}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Center Area: Quick Search / Command Palette Trigger */}
                    <div className="hidden md:flex flex-1 min-w-0 justify-center px-1 lg:px-3 xl:px-6 max-w-[230px] lg:max-w-xs xl:max-w-md 2xl:max-w-xl mx-auto">
                        <button
                            type="button"
                            onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))}
                            className="w-full flex items-center justify-between gap-2 px-2.5 lg:px-3.5 py-1.5 rounded-xl bg-slate-100/80 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] border border-slate-200/80 dark:border-white/10 hover:border-primary-400/60 dark:hover:border-primary-500/40 text-slate-500 dark:text-slate-400 transition-all duration-200 shadow-2xs group cursor-pointer"
                            title="Quick Search (Ctrl+K)"
                        >
                            <div className="flex items-center gap-2.5 min-w-0">
                                <Search className="h-3.5 w-3.5 text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors shrink-0" />
                                <span className="text-xs font-medium truncate text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-200">
                                    {user?.role === 'SUPER_ADMIN'
                                        ? 'Search pages, tenants, extensions...'
                                        : 'Search pages, extensions, call records...'}
                                </span>
                            </div>
                            <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-bold font-mono text-slate-400 dark:text-slate-500 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-md shadow-2xs shrink-0">
                                Ctrl K
                            </kbd>
                        </button>
                    </div>

                    {/* Right Area: Live Telemetry, Mobile Search, Dark Mode & User Profile */}
                    <div className="flex items-center justify-end space-x-1.5 sm:space-x-2 md:space-x-3 shrink-0">
                    {/* Mobile Search Button */}
                    <button
                        type="button"
                        onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))}
                        className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-primary-600 transition-colors"
                        title="Quick Search"
                    >
                        <Search className="h-4 w-4" />
                    </button>

                    {/* Admin Wallet Balance Pill */}
                    {user?.role === 'ADMIN' && balance !== undefined && (
                        <Link
                            to="/wallet"
                            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold shadow-2xs hover:bg-emerald-100/80 dark:hover:bg-emerald-900/40 transition-colors"
                            title="Available Wallet Balance"
                        >
                            <Wallet className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                            <span className="font-mono">${Number(balance || 0).toFixed(2)}</span>
                        </Link>
                    )}

                    {/* Live Metrics Telemetry Pill */}
                    <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 px-1.5 xl:px-2 py-1 rounded-xl bg-gray-50/80 dark:bg-white/[0.03] border border-gray-200/80 dark:border-white/10 shadow-2xs text-xs font-medium shrink-0">
                        <div className="flex items-center gap-1 xl:gap-1.5 px-1.5 xl:px-2 py-0.5 rounded-lg">
                            <span className="relative flex h-2 w-2">
                                {socketStatus === 'connected' && activeCallsCount > 0 && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>}
                                <span className={`relative inline-flex rounded-full h-2 w-2 ${socketStatus === 'connected' ? (activeCallsCount > 0 ? 'bg-emerald-500' : 'bg-emerald-400') : 'bg-gray-400'}`}></span>
                            </span>
                            <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300 uppercase">
                                Calls: <strong className="font-mono text-gray-900 dark:text-white">{activeCallsCount}</strong>
                            </span>
                        </div>
                        <div className="h-3 w-[1px] bg-gray-200 dark:bg-white/10" />
                        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-lg">
                            <Activity className="h-3 w-3 text-blue-500" />
                            <span className="text-[11px] font-bold text-gray-600 dark:text-gray-300 uppercase">
                                Queue: <strong className="font-mono text-gray-900 dark:text-white">{queueDepth}</strong>
                            </span>
                        </div>
                    </div>

                    {isImpersonating && (
                        <div className="flex items-center bg-yellow-50 dark:bg-yellow-950/40 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-wide border border-yellow-200 dark:border-yellow-700/50 shadow-2xs animate-pulse">
                            <span className="mr-1 hidden sm:inline">IMP</span>
                            <button
                                onClick={exitImpersonation}
                                className="underline hover:text-red-600 transition-colors cursor-pointer"
                            >
                                Exit
                            </button>
                        </div>
                    )}

                    {/* Dark Mode Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="relative inline-flex items-center justify-center h-9 w-9 rounded-xl border border-[var(--color-hairline)] bg-[var(--color-canvas-soft)] text-[var(--color-ink-mute)] hover:text-amber-500 hover:border-amber-400/50 dark:hover:text-amber-400 dark:hover:border-amber-500/40 transition-all duration-200 focus:outline-none shadow-xs active:scale-95"
                        title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                        id="dark-mode-toggle"
                    >
                        <div className="relative h-5 w-5 flex items-center justify-center">
                            <Sun
                                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${isDark
                                    ? 'opacity-100 rotate-0 scale-100 text-amber-400'
                                    : 'opacity-0 rotate-90 scale-0'
                                    }`}
                            />
                            <Moon
                                className={`absolute inset-0 h-5 w-5 transition-all duration-300 ${isDark
                                    ? 'opacity-0 -rotate-90 scale-0'
                                    : 'opacity-100 rotate-0 scale-100 text-slate-600'
                                    }`}
                            />
                        </div>
                    </button>

                    {/* User Profile Dropdown */}
                    <HeadlessMenu as="div" className="relative">
                        <HeadlessMenu.Button className="flex items-center gap-2 p-1 pr-2 rounded-xl hover:bg-gray-100 dark:hover:bg-white/5 transition-colors focus:outline-none">
                            <div className="h-8 w-8 rounded-lg bg-primary-100 dark:bg-primary-900/40 border border-primary-200 dark:border-primary-500/30 flex items-center justify-center text-primary-700 dark:text-primary-300 font-bold text-xs shadow-xs shrink-0">
                                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                            </div>
                            <div className="hidden xl:flex flex-col items-start text-left leading-tight">
                                <span className="text-xs font-bold text-gray-800 dark:text-slate-200 max-w-[110px] truncate">
                                    {user?.name || 'User'}
                                </span>
                                <span className="text-[10px] font-semibold text-gray-400 dark:text-slate-500 uppercase tracking-wider">
                                    {user?.role === 'SUPER_ADMIN' ? 'Super Admin' : user?.role || 'Account'}
                                </span>
                            </div>
                        </HeadlessMenu.Button>
                        <Transition
                            as={Fragment}
                            enter="transition ease-out duration-100"
                            enterFrom="transform opacity-0 scale-95"
                            enterTo="transform opacity-100 scale-100"
                            leave="transition ease-in duration-75"
                            leaveFrom="transform opacity-100 scale-100"
                            leaveTo="transform opacity-0 scale-95"
                        >
                            <HeadlessMenu.Items className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl bg-white dark:bg-[#12141c] border border-gray-200 dark:border-white/15 shadow-xl p-2 z-50 focus:outline-none">
                                <div className="px-3 py-2 border-b border-gray-100 dark:border-white/10 mb-1">
                                    <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.name || 'User'}</p>
                                    <p className="text-xs text-gray-500 dark:text-slate-400 truncate">{user?.email}</p>
                                </div>
                                <HeadlessMenu.Item>
                                    {({ active }) => (
                                        <button
                                            onClick={() => setIsProfileOpen(true)}
                                            className={`${active ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-700 dark:text-primary-300' : 'text-gray-700 dark:text-slate-300'} flex w-full items-center rounded-xl px-3 py-2 text-xs font-semibold`}
                                        >
                                            <User className="mr-2 h-4 w-4" /> My Profile
                                        </button>
                                    )}
                                </HeadlessMenu.Item>
                                <HeadlessMenu.Item>
                                    {({ active }) => (
                                        <button
                                            onClick={() => {
                                                if (window.confirm("Are you sure you want to sign out?")) {
                                                    logout();
                                                }
                                            }}
                                            className={`${active ? 'bg-red-50 dark:bg-red-500/20 text-red-600 dark:text-red-300' : 'text-red-500 dark:text-red-400'} flex w-full items-center rounded-xl px-3 py-2 text-xs font-semibold`}
                                        >
                                            <LogOut className="mr-2 h-4 w-4" /> Sign out
                                        </button>
                                    )}
                                </HeadlessMenu.Item>
                            </HeadlessMenu.Items>
                        </Transition>
                    </HeadlessMenu>
                </div>
                </div>

                {/* Second Row: Dedicated Navigation Titles Bar (Tablet & Desktop) */}
                <div className="hidden md:block w-full border-t border-slate-100 dark:border-white/5 bg-slate-50/70 dark:bg-[#080a10]/90 px-4 md:px-6">
                    <TopNavbar />
                </div>

                {/* Mobile Navigation Drawer (< md) */}
                {mobileMenuOpen && (
                    <div className="md:hidden fixed inset-x-0 top-14 bottom-0 z-50 bg-slate-900/40 dark:bg-black/70 backdrop-blur-xs">
                        <div className="bg-white dark:bg-[#0c0d12] border-b border-slate-200 dark:border-white/10 shadow-2xl max-h-[calc(100dvh-3.5rem)] overflow-y-auto p-4 space-y-4">
                            {/* Mobile Context Bar: Badges, Wallet & Telemetry */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-white/10">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="inline-flex items-center rounded-lg bg-primary-50 dark:bg-purple-950/40 px-2.5 py-1 text-xs font-bold text-primary-700 dark:text-[#c084fc] border border-primary-200/70 dark:border-purple-500/20 uppercase">
                                        {user?.tenant?.name || user?.tenantId || 'No Company'}
                                    </span>
                                    {user?.role !== 'SUPER_ADMIN' && user?.tenant?.customerCode && (
                                        <span className="inline-flex items-center rounded-lg bg-gray-100 dark:bg-white/5 px-2 py-1 text-xs font-mono font-bold text-gray-600 dark:text-slate-300">
                                            {formatCustomerId(user?.tenant?.customerCode)}
                                        </span>
                                    )}
                                    <span className="inline-flex items-center rounded-lg bg-indigo-50 dark:bg-indigo-950/40 px-2 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase">
                                        {user?.role === 'SUPER_ADMIN' ? 'Platform' : user?.role}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    {user?.role === 'ADMIN' && balance !== undefined && (
                                        <Link
                                            to="/wallet"
                                            onClick={() => setMobileMenuOpen(false)}
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold font-mono"
                                        >
                                            <Wallet className="h-3.5 w-3.5" />
                                            ${Number(balance || 0).toFixed(2)}
                                        </Link>
                                    )}
                                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                        <span>Calls: <strong className="font-mono">{activeCallsCount}</strong></span>
                                        <span className="text-slate-300 dark:text-white/20">|</span>
                                        <span>Queue: <strong className="font-mono">{queueDepth}</strong></span>
                                    </div>
                                </div>
                            </div>

                            {/* Navigation Accordion Sections */}
                            <div className="space-y-2">
                                {navItems.map((cat) => {
                                    const CatIcon = cat.icon;
                                    const isSubActive = cat.hasSubmenu && cat.subItems.some(sub => location.pathname.startsWith(sub.href));
                                    const isExpanded = expandedMobileCat === cat.name || (expandedMobileCat === null && isSubActive);

                                    return (
                                        <div key={cat.name} className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/50 dark:bg-white/[0.02] overflow-hidden">
                                            <button
                                                type="button"
                                                onClick={() => setExpandedMobileCat(prev => (prev === cat.name ? '' : cat.name))}
                                                className="w-full flex items-center justify-between px-3.5 py-3 text-left font-bold text-sm text-slate-800 dark:text-slate-100"
                                            >
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <div className="h-8 w-8 rounded-xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                                                        {CatIcon && <CatIcon className="h-4 w-4" />}
                                                    </div>
                                                    <span className="truncate">{cat.name}</span>
                                                </div>
                                                <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isExpanded ? 'rotate-180 text-teal-600' : ''}`} />
                                            </button>

                                            {isExpanded && cat.hasSubmenu && (
                                                <div className="px-2.5 pb-2.5 pt-1 grid grid-cols-1 gap-1 border-t border-slate-100 dark:border-white/5">
                                                    {cat.subItems.map((sub) => {
                                                        const SubIcon = sub.icon;
                                                        const isSubItemActive = location.pathname === sub.href;
                                                        return (
                                                            <Link
                                                                key={sub.name}
                                                                to={sub.href}
                                                                onClick={() => setMobileMenuOpen(false)}
                                                                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                                                                    isSubItemActive
                                                                        ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/40'
                                                                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                                                                }`}
                                                            >
                                                                {SubIcon && <SubIcon className="h-4 w-4 opacity-80 shrink-0" />}
                                                                <span className="truncate">{sub.name}</span>
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </header>

            <UserProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
        </>
    );
};

export default Header;
