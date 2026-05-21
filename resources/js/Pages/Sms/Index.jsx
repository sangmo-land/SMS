import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

function originTypeLabel(originType) {
    if (!originType) {
        return 'Origin';
    }

    return originType.split('\\').pop();
}

function statusClasses(status) {
    const classes = {
        delivered: 'bg-emerald-100 text-emerald-800',
        failed: 'bg-red-100 text-red-800',
        pending: 'bg-amber-100 text-amber-800',
        sent: 'bg-blue-100 text-blue-800',
        draft: 'bg-slate-100 text-slate-700',
    };

    return classes[status] || classes.draft;
}

export default function Index({ messages, filters }) {
    const { flash } = usePage().props;
    const { data, setData, get, processing } = useForm({
        search: filters.search || '',
        status: filters.status || '',
        origin_type: filters.origin_type || '',
    });

    function applyFilters(e) {
        e.preventDefault();
        get(route('sms.index'), {
            preserveState: true,
            replace: true,
        });
    }

    return (
        <AuthenticatedLayout
            title="SMS history"
            eyebrow="Operations log"
            actions={
                <Link
                    href={route('sms.create')}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                    New SMS
                </Link>
            }
        >
            <Head title="SMS History" />

            <div className="space-y-6">
                {flash?.success && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                        {flash.success}
                    </div>
                )}

                <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                    <form
                        onSubmit={applyFilters}
                        className="grid gap-4 lg:grid-cols-[1fr_180px_180px_auto]"
                    >
                        <div>
                            <label
                                htmlFor="search"
                                className="text-xs font-semibold uppercase text-slate-500"
                            >
                                Search
                            </label>
                            <input
                                id="search"
                                type="search"
                                value={data.search}
                                onChange={(e) =>
                                    setData('search', e.target.value)
                                }
                                className="mt-2 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                placeholder="Recipient or message content"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="status"
                                className="text-xs font-semibold uppercase text-slate-500"
                            >
                                Status
                            </label>
                            <select
                                id="status"
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                                className="mt-2 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="">All statuses</option>
                                <option value="pending">Pending</option>
                                <option value="sent">Sent</option>
                                <option value="failed">Failed</option>
                                <option value="delivered">Delivered</option>
                                <option value="draft">Draft</option>
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="origin_type"
                                className="text-xs font-semibold uppercase text-slate-500"
                            >
                                Origin
                            </label>
                            <select
                                id="origin_type"
                                value={data.origin_type}
                                onChange={(e) =>
                                    setData('origin_type', e.target.value)
                                }
                                className="mt-2 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="">All origins</option>
                                <option value="network">Network</option>
                                <option value="bank">Bank</option>
                            </select>
                        </div>

                        <div className="flex items-end gap-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50"
                            >
                                Filter
                            </button>
                            <Link
                                href={route('sms.index')}
                                className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300"
                            >
                                Reset
                            </Link>
                        </div>
                    </form>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
                    <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-5 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-lg font-semibold text-slate-950">
                                Message attempts
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                {messages.total} records tracked for your
                                account.
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                        Recipient
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                        Content
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                        Origin
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                        Provider
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase text-slate-500">
                                        Date
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                                {messages.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="px-6 py-12 text-center"
                                        >
                                            <p className="text-sm font-semibold text-slate-950">
                                                No SMS messages found.
                                            </p>
                                            <p className="mt-1 text-sm text-slate-500">
                                                Create a new SMS or adjust your
                                                filters.
                                            </p>
                                        </td>
                                    </tr>
                                )}

                                {messages.data.map((message) => (
                                    <tr
                                        key={message.id}
                                        className="transition hover:bg-slate-50"
                                    >
                                        <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-slate-950">
                                            {message.recipient_phone}
                                        </td>
                                        <td className="max-w-xl px-6 py-4 text-sm text-slate-700">
                                            <p className="line-clamp-2">
                                                {message.content}
                                            </p>
                                            {message.error_message && (
                                                <p className="mt-2 rounded-md bg-red-50 px-2 py-1 text-xs font-medium text-red-700">
                                                    {message.error_message}
                                                </p>
                                            )}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                                            <div className="font-semibold text-slate-950">
                                                {message.origin?.name ??
                                                    'Unknown'}
                                            </div>
                                            <div className="text-xs text-slate-500">
                                                {originTypeLabel(
                                                    message.origin_type,
                                                )}
                                            </div>
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClasses(
                                                    message.status,
                                                )}`}
                                            >
                                                {message.status}
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                                            {message.provider ?? 'Pending'}
                                        </td>
                                        <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">
                                            {new Date(
                                                message.created_at,
                                            ).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {messages.links.length > 3 && (
                        <div className="flex flex-wrap gap-2 border-t border-slate-200 px-6 py-4">
                            {messages.links.map((link) => (
                                <Link
                                    key={`${link.label}-${link.url}`}
                                    href={link.url ?? '#'}
                                    preserveScroll
                                    className={`rounded-md px-3 py-2 text-sm font-semibold ${
                                        link.active
                                            ? 'bg-slate-950 text-white'
                                            : 'text-slate-700 hover:bg-slate-100'
                                    } ${
                                        !link.url
                                            ? 'pointer-events-none opacity-50'
                                            : ''
                                    }`}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </AuthenticatedLayout>
    );
}
