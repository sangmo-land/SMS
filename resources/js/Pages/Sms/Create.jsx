import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useLanguage } from '@/i18n';
import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ networks, banks }) {
    const { t } = useLanguage();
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

    function normalizePhoneInput(value) {
        const stripped = value.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');

        return stripped.startsWith('+') ? stripped : `+${stripped}`;
    }

    return (
        <AuthenticatedLayout
            title={t('compose_title')}
            eyebrow={t('compose_eyebrow')}
            actions={
                <Link
                    href={route('sms.index')}
                    className="hidden rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 sm:inline-flex"
                >
                    {t('history')}
                </Link>
            }
        >
            <Head title={t('compose_eyebrow')} />

            <form onSubmit={submit} className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
                <section className="rounded-lg border border-slate-200 bg-white shadow-sm">
                    <div className="border-b border-slate-200 px-6 py-5">
                        <h2 className="text-lg font-semibold text-slate-950">
                            {t('message_details')}
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            {t('message_details_copy')}
                        </p>
                    </div>

                    <div className="space-y-6 p-6">
                        <div>
                            <InputLabel
                                htmlFor="recipient_phone"
                                value={t('recipient_phone')}
                            />
                            <TextInput
                                id="recipient_phone"
                                type="tel"
                                inputMode="tel"
                                maxLength="16"
                                pattern="^\+[1-9]\d{7,14}$"
                                value={data.recipient_phone}
                                onChange={(e) =>
                                    setData(
                                        'recipient_phone',
                                        normalizePhoneInput(e.target.value),
                                    )
                                }
                                className="mt-2 block w-full"
                                placeholder={t('recipient_placeholder')}
                                isFocused
                            />
                            <InputError
                                message={errors.recipient_phone}
                                className="mt-2"
                            />
                        </div>

                        <div>
                            <InputLabel value={t('origin_type')} />
                            <div className="mt-2 grid gap-3 sm:grid-cols-2">
                                {[
                                    {
                                        value: 'network',
                                        label: t('network'),
                                        note: t('network_examples'),
                                    },
                                    {
                                        value: 'bank',
                                        label: t('bank'),
                                        note: t('bank_examples'),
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
                                value={t('verified_origin', {
                                    type:
                                        originCategory === 'network'
                                            ? t('network').toLowerCase()
                                            : t('bank').toLowerCase(),
                                })}
                            />
                            <select
                                id="origin_id"
                                value={data.origin_id}
                                onChange={(e) =>
                                    setData('origin_id', e.target.value)
                                }
                                className="mt-2 block w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            >
                                <option value="">{t('select_origin')}</option>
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
                            <InputLabel
                                htmlFor="content"
                                value={t('sms_content')}
                            />
                            <textarea
                                id="content"
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                                className="mt-2 block min-h-44 w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                maxLength="1000"
                                placeholder={t('content_placeholder')}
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
                            {t('message_preview')}
                        </p>
                        <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-xs font-semibold uppercase text-slate-500">
                                    {t('from')}
                                </span>
                                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
                                    {selectedOrigin?.name ??
                                        t('select_origin_preview')}
                                </span>
                            </div>
                            <div className="mt-4 rounded-lg bg-white p-4 text-sm leading-6 text-slate-700 shadow-sm">
                                {data.content || t('preview_placeholder')}
                            </div>
                            <p className="mt-4 text-xs text-slate-500">
                                {t('recipient')}:{' '}
                                <span className="font-semibold text-slate-700">
                                    {data.recipient_phone ||
                                        t('recipient_not_set')}
                                </span>
                            </p>
                        </div>
                    </section>

                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm font-semibold uppercase text-slate-500">
                            {t('origin_record')}
                        </p>
                        <dl className="mt-5 space-y-4 text-sm">
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">{t('type')}</dt>
                                <dd className="font-semibold capitalize text-slate-950">
                                    {originCategory}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">{t('name')}</dt>
                                <dd className="text-right font-semibold text-slate-950">
                                    {selectedOrigin?.name ?? t('not_selected')}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">
                                    {t('country')}
                                </dt>
                                <dd className="font-semibold text-slate-950">
                                    {selectedOrigin?.country ?? t('any')}
                                </dd>
                            </div>
                            <div className="flex justify-between gap-4">
                                <dt className="text-slate-500">{t('code')}</dt>
                                <dd className="font-semibold text-slate-950">
                                    {selectedOrigin?.code ?? t('none')}
                                </dd>
                            </div>
                        </dl>
                    </section>

                    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                        <PrimaryButton
                            disabled={processing}
                            className="w-full justify-center bg-blue-600 text-sm normal-case tracking-normal hover:bg-blue-700 focus:bg-blue-700"
                        >
                            {processing ? t('sending') : t('nav_send_sms')}
                        </PrimaryButton>
                        <Link
                            href={route('sms.index')}
                            className="mt-3 block text-center text-sm font-semibold text-slate-600 hover:text-slate-950"
                        >
                            {t('cancel')}
                        </Link>
                    </section>
                </aside>
            </form>
        </AuthenticatedLayout>
    );
}
