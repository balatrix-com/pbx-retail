import React, { useState } from 'react';
import { Lock, Activity, X } from 'lucide-react';
import api from '../../services/api';
import CreativeFormSidebar from '../common/CreativeFormSidebar';

const MonitoringExtensionModal = ({
    onClose,
    onSubmit,
    loading,
    isEditing = false,
    initialExtension = '',
    initialSecret = '',
    initialName = '',
    initialUserId = '',
    users = [],
    subscriptions = [],
    tenantId,
    customerCode = ''
}) => {
    const [suffix, setSuffix] = useState(initialExtension && customerCode && initialExtension.startsWith(customerCode)
        ? initialExtension.slice(customerCode.length) : '');
    const [secret, setSecret] = useState(initialSecret);
    const [name, setName] = useState(initialName);
    const [selectedUserId, setSelectedUserId] = useState(initialUserId);
    const [userList, setUserList] = useState(users);
    const [error, setError] = useState('');
    const [subscriptionId, setSubscriptionId] = useState('');

    // Fetch users if not passed via props (runs once on mount or when tenantId changes)
    React.useEffect(() => {
        if (users && users.length > 0) {
            setUserList(users);
            if (!selectedUserId && users[0]) {
                setSelectedUserId(users[0].id);
                if (!name) setName(users[0].name || users[0].email);
            }
            return;
        }

        let isMounted = true;
        const fetchUsers = async () => {
            try {
                const params = tenantId ? { tenantId, limit: 100 } : { limit: 100 };
                const res = await api.get('/users', { params });
                if (!isMounted) return;
                const fetched = res.data?.data || (Array.isArray(res.data) ? res.data : []);
                setUserList(fetched);
                if (!selectedUserId && fetched.length > 0) {
                    const first = fetched.find(u => u.id === initialUserId) || fetched[0];
                    setSelectedUserId(first.id);
                    if (!name) setName(first.name || first.email);
                }
            } catch (err) {
                console.error('Failed to fetch users in MonitoringExtensionModal:', err);
            }
        };

        fetchUsers();
        return () => { isMounted = false; };
    }, [tenantId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!selectedUserId) {
            setError('Please select a user');
            return;
        }

        if (!customerCode || !/^(0[1-9]|[1-9][0-9])$/.test(suffix)) {
            setError('Enter a two-digit monitoring suffix from 01 to 99');
            return;
        }
        if (!secret && !isEditing) {
            setError('SIP password is required');
            return;
        }

        onSubmit({
            monitoringExtension: `${customerCode}${suffix}`,
            monitoringSecret: secret,
            name,
            userId: selectedUserId
            ,subscriptionId: subscriptionId || undefined
        });
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm flex items-center justify-center z-[70] p-2 sm:p-4">
            <div className="bg-white dark:bg-[#0c0e17] rounded-2xl sm:rounded-3xl border border-slate-200/80 dark:border-white/10 shadow-2xl w-full max-w-3xl overflow-y-auto md:overflow-hidden flex flex-col md:flex-row max-h-[94dvh] sm:max-h-[92dvh] animate-in fade-in zoom-in-95 duration-200">
                <CreativeFormSidebar
                    icon={Activity}
                    title={isEditing ? 'Edit Monitoring Settings' : 'Enable Monitoring'}
                    subtitle="Assign a SIP extension and password for checking calls. The user will use these credentials in their softphone."
                    badge="Call Monitoring"
                    className="md:w-72"
                />

                <div className="flex-1 flex flex-col min-w-0 md:min-h-0 md:overflow-y-auto">
                    <div className="flex justify-end px-6 pt-5 pb-1">
                        <button
                            type="button"
                            onClick={onClose}
                            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 rounded-xl transition-all cursor-pointer"
                            title="Close"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                        {error && (
                            <div role="alert" className="mb-4 bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 p-3 rounded-xl text-xs font-semibold border border-rose-200 dark:border-rose-900/40">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                    {!isEditing && <label className="block">Owning subscription<select className="w-full border rounded p-2" value={subscriptionId} onChange={e => setSubscriptionId(e.target.value)} required><option value="">Select subscription</option>{subscriptions.map(s => <option disabled={s.usage.monitoring_extensions >= s.entitlement_snapshot.monitoring_extensions} key={s.id} value={s.id}>{s.plan_name} ({s.subscription_id}) — {Math.max(0, s.entitlement_snapshot.monitoring_extensions - s.usage.monitoring_extensions)} available</option>)}</select></label>}
                    {/* User Selection Dropdown */}
                    <div>
                        <label htmlFor="monitoring-user" className="block text-sm font-medium text-gray-700 mb-1">Select User</label>
                        <select
                            id="monitoring-user"
                            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-primary-500 outline-none bg-white"
                            value={selectedUserId}
                            onChange={e => {
                                const uid = e.target.value;
                                setSelectedUserId(uid);
                                const selected = userList.find(u => u.id === uid);
                                if (selected) setName(selected.name || selected.email);
                            }}
                            required
                        >
                            <option value="" disabled>Select a user...</option>
                            {userList.map(user => {
                                const tenantName = user.tenant?.name ? ` [${user.tenant.name}]` : '';
                                const role = user.role ? ` (${user.role})` : '';
                                return (
                                    <option key={user.id} value={user.id}>
                                        {user.name || user.email}{role}{tenantName}
                                    </option>
                                );
                            })}
                        </select>
                        {isEditing && <p className="text-xs text-gray-500 mt-1">Choosing another user transfers this monitoring seat.</p>}
                    </div>

                    <div>
                        <label htmlFor="monitoring-suffix" className="block text-sm font-medium text-gray-700 mb-1">Monitoring Extension</label>
                        <div className="flex items-center gap-2">
                            <span className="inline-flex items-center gap-1 rounded border border-gray-300 bg-gray-100 px-3 py-2 font-mono text-gray-700" title="Customer code cannot be changed"><Lock size={14} />{customerCode || 'Loading'}</span>
                            <input
                                type="text"
                                id="monitoring-suffix"
                                inputMode="numeric"
                                pattern="[0-9]{2}"
                                maxLength={2}
                                className="w-20 border border-gray-300 rounded p-2 font-mono focus:ring-2 focus:ring-primary-500 outline-none"
                                value={suffix}
                                onChange={e => setSuffix(e.target.value.replace(/\D/g, '').slice(0, 2))}
                                placeholder="01"
                                required
                            />
                        </div>
                        <p className="text-xs text-gray-500 mt-1">Enter 01–99. The customer code stays locked.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">User Name (Caller ID Name)</label>
                        <input
                            type="text"
                            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-primary-500 outline-none"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">SIP Password</label>
                        <input
                            type="password"
                            className="w-full border border-gray-300 p-2 rounded focus:ring-2 focus:ring-primary-500 outline-none"
                            value={secret}
                            onChange={e => setSecret(e.target.value)}
                            placeholder="Strong password"
                            required={!isEditing}
                        />
                        {isEditing && <p className="mt-1 text-xs text-gray-500">Leave blank to keep the current SIP password.</p>}
                    </div>

                    <div className="flex justify-end gap-2 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50 flex items-center"
                            disabled={loading}
                        >
                            {loading ? (isEditing ? 'Updating...' : 'Enabling...') : (isEditing ? 'Update Settings' : 'Enable Monitoring')}
                        </button>
                    </div>
                </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MonitoringExtensionModal;
