import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import { useSubscriptionQuery } from '../../hooks/useBillingQueries';
import { CreditCard, RefreshCw } from 'lucide-react';
import TenantSubscriptionsView from '../../components/subscription/TenantSubscriptionsView';

const SubscriptionsPage = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { refetch: refetchSubscription } = useSubscriptionQuery();

    const handleRefreshAll = () => {
        queryClient.invalidateQueries({ queryKey: ['subscription'] });
        queryClient.invalidateQueries({ queryKey: ['wallet'] });
        refetchSubscription();
    };

    return (
        <div className="w-full pb-16 space-y-7 max-w-7xl mx-auto animate-in fade-in duration-300">
            {/* Hero Header Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 p-8 text-white shadow-xl shadow-teal-900/15">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 rounded-full bg-white/10 blur-2xl pointer-events-none" />
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                    <div className="space-y-1.5 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold tracking-wide border border-white/20">
                            <CreditCard size={14} className="text-teal-200" />
                            <span>Tenant Billing & Recurring Services</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-display">
                            Subscriptions Management
                        </h1>
                        <p className="text-teal-100 text-xs sm:text-sm font-medium">
                            View and manage active tenant subscriptions, quotas, and recurring billing lines across the platform.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={handleRefreshAll}
                            className="inline-flex justify-center items-center gap-2 rounded-2xl bg-white hover:bg-teal-50 px-5 py-3 text-xs font-bold text-teal-800 shadow-lg shadow-black/10 transition-all active:scale-95 cursor-pointer w-full sm:w-auto"
                        >
                            <RefreshCw size={15} className="text-teal-700" />
                            <span>Refresh Overview</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Subscriptions View */}
            <TenantSubscriptionsView 
                onBrowseCatalog={() => navigate('/super-admin/packages')}
                onBrowsePlans={() => navigate('/super-admin/plans')}
            />
        </div>
    );
};

export default SubscriptionsPage;

