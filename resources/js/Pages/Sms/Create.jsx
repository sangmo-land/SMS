import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ networks, banks }) {
    const [originCategory, setOriginCategory] = useState('network');

    const { data, setData, post, processing, errors } = useForm({
        recipient_phone: '',
        content: '',
        origin_category: 'network',
        origin_id: '',
    });

    const origins = originCategory === 'network' ? networks : banks;
    const selectedOrigin = origins.find(
        (origin) => String(origin.id) === String(data.origin_id),
    );

    function handleOriginCategoryChange(category) {
        setOriginCategory(category);
        setData({
            ...data,
            origin_category: category,
            origin_id: '',
        });
    }

    function submit(e) {
        e.preventDefault();
        post(route('sms.store'));
    }

    return (
        <AuthenticatedLayout
            title="Compose message"
            eyebrow="Send SMS"
            actions={
                <Link
                    href={route('sms.index')}
                    className="hidden rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 sm:inline-flex"
                >
                    History
                </Link>
            }
        >
            <Head title="Send SMS" />

            <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
                <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 px-6 py-5">
                        <h2 className="text-lg font-semibold text-slate-950">
                            Message details
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Choose a verified origin and write the content to
                            send.
                        </p>
                    </div>

                    <div className="space-y-6 p-6">
                        <div>
                            <InputLabel
                                htmlFor="recipient_phone"
                                value="Recipient phone"
                            />
                            <TextInput
                                id="recipient_phone"
                                type="text"
                                value={data.recipient_phone}
                                onChange={(e) =>
                                    setData('recipient_phone', e.target.value)
                                }
                                className="mt-2 block w-full"
                                placeholder="Example: +2376XXXXXXXX"
                                isFocused
                            />
                            <InputError
                                message={errors.recipient_phone}
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <InputLabel value="Origin type" />
                            <div className="mt-2 grid gap-3 sm:grid-cols-2">
                                {[
                                    {
                                        value: 'network',
                                        label: 'Network',
                                        note: 'Orange, MTN, Camtel',
                                    },
                                    {
                                        value: 'bank',
                                        label: 'Bank',
                                        note: 'UBA, Ecobank, BICEC',
                                    },
                                ].map((category) => {
                                    const active =
                                        originCategory === category.value;

                                    return (
                                        <button
                                            key={category.value}
                                            type="button"
                                            onClick={() =>
                                                handleOriginCategoryChange(
                                                    category.value,
                                                )
                                            }
                                            className={`rounded-lg border p-4 text-left transition ${
                                                active
                                                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-100'
                                                    : 'border-slate-200 bg-white hover:border-slate-300'
                                            }`}
                                        >
                                            <span className="block text-sm font-semibold text-slate-950">
                                                {category.label}
                                            </span>
                                            <span className="mt-1 block text-xs text-slate-500">
                                                {category.note}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                            <InputError
                                message={errors.origin_category}
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <InputLabel
                                htmlFor="origin_id"
                                value={`Verified ${
                                    originCategory === 'network'
                                        ? 'network'
                                        : 'bank'
                                }`}
                            />
                            <select
                                id="origin_id"
                                value={data.origin_id}
                                onChange={(e) =>
                                    setData('origin_id', e.target.value)
                                }
                                className="mt-2 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="">Select an origin</option>
                                {origins.map((origin) => (
                                    <option key={origin.id} value={origin.id}>
                                        {origin.name}
                                    </option>
                                ))}
                            </select>
                            <InputError
                                message={errors.origin_id}
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <InputLabel htmlFor="content" value="SMS content" />
                            <textarea
                                id="content"
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                                className="mt-2 block min-h-44 w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                maxLength="1000"
                                placeholder="Type your SMS message here"
                            />
                            <div className="mt-2 flex items-center justify-between gap-4">
                                <InputError message={errors.content} />
                                <p className="text-sm text-slate-500">
                                    {data.content.length}/1000
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <aside className="space-y-6">
                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-semibold uppercase text-slate-500">
                            Message preview
                        </p>
                        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-xs font-semibold uppercase text-slate-500">
                                    From
                                </span>
                                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                                    {selectedOrigin?.name ?? 'Select origin'}
                                </span>
                            </div>
                            <div className="mt-4 rounded-lg bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm">
                                {data.content || 'Your message preview appears here.'}
                            </div>
                            <p className="mt-4 text-xs text-slate-500">
                                Recipient:{' '}
                                <span className="font-semibold text-slate-700">
                                    {data.recipient_phone || 'Not set'}
                                </span>
                            </p>
                        </div>
                    </section>

                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-semibold uppercase text-slate-500">
                            Origin record
                        </p>
                        <dl className="mt-5 space-y-4 text-sm">
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">Type</dt>
                                <dd className="font-semibold capitalize text-slate-950">
                                    {originCategory}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">Name</dt>
                                <dd className="text-right font-semibold text-slate-950">
                                    {selectedOrigin?.name ?? 'Not selected'}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">Country</dt>
                                <dd className="font-semibold text-slate-950">
                                    {selectedOrigin?.country ?? 'Any'}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">Code</dt>
                                <dd className="font-semibold text-slate-950">
                                    {selectedOrigin?.code ?? 'None'}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <PrimaryButton
                            disabled={processing}
                            className="w-full justify-center bg-blue-600 text-sm normal-case tracking-normal hover:bg-blue-700 focus:bg-blue-700"
                        >
                            {processing ? 'Sending...' : 'Send SMS'}
                        </PrimaryButton>
                        <Link
                            href={route('sms.index')}
                            className="mt-3 block text-center text-sm font-semibold text-slate-600 hover:text-slate-950"
                        >
                            Cancel
                        </Link>
                    </section>
                </aside>
            </form>
        </AuthenticatedLayout>
    );
}
