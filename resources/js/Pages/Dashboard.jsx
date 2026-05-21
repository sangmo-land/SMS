import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/i18n';
import { Head, Link } from '@inertiajs/react';

function StatCard({ label, value, detail, tone = 'slate' }) {
    const tones = {
        blue: 'border-blue-100 bg-blue-50 text-blue-700',
        emerald: 'border-emerald-100 bg-emerald-50 text-emerald-700',
        amber: 'border-amber-100 bg-amber-50 text-amber-700',
        red: 'border-red-100 bg-red-50 text-red-700',
        slate: 'border-slate-200 bg-white text-slate-700',
    };

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div
                className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}
            >
                {label}
            </div>
            <p className="mt-4 text-3xl font-bold tracking-normal text-slate-950">
                {value}
            </p>
            <p className="mt-1 text-sm text-slate-500">{detail}</p>
        </div>
    );
}

function StatusBadge({ status }) {
    const { t } = useLanguage();
    const classes = {
        delivered: 'bg-emerald-100 text-emerald-800',
        failed: 'bg-red-100 text-red-800',
        pending: 'bg-amber-100 text-amber-800',
        sent: 'bg-blue-100 text-blue-800',
        draft: 'bg-slate-100 text-slate-700',
    };

    return (
        <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                classes[status] || classes.draft
            }`}
        >
            {t(status)}
        </span>
    );
}

export default function Dashboard({ stats, recentMessages }) {
    const { locale, t } = useLanguage();

    return (
        <AuthenticatedLayout
            title={t('dashboard_title')}
            eyebrow={t('dashboard_eyebrow')}
            actions={
                <Link
                    href={route('sms.create')}
                    className="hidden rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:inline-flex"
                >
                    {t('nav_send_sms')}
                </Link>
            }
        >
            <Head title={t('dashboard_title')} />

            <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
                <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
                        <div>
                            <p className="text-sm font-semibold uppercase text-blue-600">
                                {t('sms_command_center')}
                            </p>
                            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-normal text-slate-950">
                                {t('dashboard_headline')}
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                                {t('dashboard_copy')}
                            </p>
                        </div>

                        <Link
                            href={route('sms.create')}
                            className="inline-flex justify-center rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
                        >
                            {t('new_message')}
                        </Link>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-3">
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                            <p className="text-xs font-semibold uppercase text-slate-500">
                                {t('active_origins')}
                            </p>
                            <p className="mt-2 text-2xl font-bold text-slate-950">
                                {stats.active_networks + stats.active_banks}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                {t('networks_banks', {
                                    networks: stats.active_networks,
                                    banks: stats.active_banks,
                                })}
                            </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                            <p className="text-xs font-semibold uppercase text-slate-500">
                                {t('delivery_rate')}
                            </p>
                            <p className="mt-2 text-2xl font-bold text-slate-950">
                                {stats.delivery_rate}%
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                {t('sent_or_delivered')}
                            </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                            <p className="text-xs font-semibold uppercase text-slate-500">
                                {t('provider')}
                            </p>
                            <p className="mt-2 text-2xl font-bold text-slate-950">
                                {t('ready')}
                            </p>
                            <p className="mt-1 text-sm text-slate-500">
                                {t('placeholder_service_installed')}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
                    <p className="text-sm font-semibold uppercase text-slate-400">
                        {t('message_policy')}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold tracking-normal">
                        {t('origin_clean_title')}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-slate-300">
                        {t('origin_clean_copy')}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                        {[
                            t('network'),
                            t('bank'),
                            t('provider_ready'),
                        ].map((item) => (
                            <span
                                key={item}
                                className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200"
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    label={t('total')}
                    value={stats.total}
                    detail={t('messages_created')}
                    tone="slate"
                />
                <StatCard
                    label={t('sent')}
                    value={stats.sent}
                    detail={t('sent_or_delivered')}
                    tone="emerald"
                />
                <StatCard
                    label={t('pending')}
                    value={stats.pending}
                    detail={t('awaiting_provider_state')}
                    tone="amber"
                />
                <StatCard
                    label={t('failed')}
                    value={stats.failed}
                    detail={t('needs_attention')}
                    tone="red"
                />
            </section>

            <section className="mt-6 rounded-lg border border-slate-200 bg-white shadow-sm">
                <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
                    <div>
                        <h3 className="text-base font-semibold text-slate-950">
                            {t('recent_activity')}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                            {t('latest_attempts')}
                        </p>
                    </div>
                    <Link
                        href={route('sms.index')}
                        className="text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                        {t('view_all')}
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                    {t('recipient')}
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                    {t('origin')}
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                    {t('status')}
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                    {t('date')}
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {recentMessages.length === 0 && (
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="px-6 py-10 text-center text-sm text-slate-500"
                                    >
                                        {t('no_messages_yet')}
                                    </td>
                                </tr>
                            )}

                            {recentMessages.map((message) => (
                                <tr key={message.id}>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-950">
                                        {message.recipient_phone}
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                        {message.origin?.name ?? 'Unknown'}
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4">
                                        <StatusBadge status={message.status} />
                                    </td>
                                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                                        {new Date(
                                            message.created_at,
                                        ).toLocaleString(locale)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </AuthenticatedLayout>
    );
}
