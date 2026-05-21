import Dropdown from '@/Components/Dropdown';
import LanguageToggle from '@/Components/LanguageToggle';
import { useLanguage } from '@/i18n';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

function NavItem({ item, mobile = false }) {
    const isActive = route().current(item.active);

    return (
        <Link
            href={route(item.href)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                    ? mobile
                        ? 'bg-slate-900 text-white'
                        : 'bg-white/10 text-white'
                    : mobile
                      ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
        >
            <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                    isActive
                        ? 'bg-blue-500 text-white'
                        : mobile
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-white/10 text-slate-300'
                }`}
            >
                {item.marker}
            </span>
            <span>{item.name}</span>
        </Link>
    );
}

function Brand() {
    const { t } = useLanguage();

    return (
        <Link href={route('dashboard')} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-sm font-black text-white shadow-sm">
                SD
            </span>
            <span>
                <span className="block text-base font-bold tracking-normal text-white">
                    {t('app_name')}
                </span>
                <span className="block text-xs font-medium text-slate-400">
                    {t('tagline')}
                </span>
            </span>
        </Link>
    );
}

export default function AuthenticatedLayout({
    title,
    eyebrow,
    actions,
    header,
    children,
}) {
    const user = usePage().props.auth.user;
    const { t } = useLanguage();
    const [showingMobileNav, setShowingMobileNav] = useState(false);
    const navigation = [
        {
            name: t('nav_dashboard'),
            href: 'dashboard',
            active: 'dashboard',
            marker: 'D',
        },
        {
            name: t('nav_send_sms'),
            href: 'sms.create',
            active: 'sms.create',
            marker: 'S',
        },
        {
            name: t('nav_sms_history'),
            href: 'sms.index',
            active: 'sms.index',
            marker: 'H',
        },
    ];

    return (
        <div className="min-h-screen bg-slate-100 text-slate-950">
            <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col bg-slate-950 px-5 py-6 lg:flex">
                <Brand />

                <nav className="mt-10 space-y-1">
                    {navigation.map((item) => (
                        <NavItem key={item.name} item={item} />
                    ))}
                </nav>

                <div className="mt-auto rounded-lg border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-xs font-semibold uppercase text-slate-400">
                        {t('provider')}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-white">
                        {t('provider_placeholder')}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-400">
                        {t('provider_ready_note')}
                    </p>
                </div>
            </aside>

            <div className="lg:pl-72">
                <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
                    <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center gap-3 lg:hidden">
                            <button
                                type="button"
                                onClick={() =>
                                    setShowingMobileNav(
                                        (previousState) => !previousState,
                                    )
                                }
                                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700"
                            >
                                {t('menu')}
                            </button>
                            <Link
                                href={route('dashboard')}
                                className="flex items-center gap-2"
                            >
                                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-xs font-black text-white">
                                    SD
                                </span>
                                <span className="text-sm font-bold">
                                    {t('app_name')}
                                </span>
                            </Link>
                        </div>

                        <div className="hidden min-w-0 lg:block">
                            {eyebrow && (
                                <p className="text-xs font-semibold uppercase text-slate-500">
                                    {eyebrow}
                                </p>
                            )}
                            {title && (
                                <h1 className="truncate text-lg font-semibold text-slate-950">
                                    {title}
                                </h1>
                            )}
                        </div>

                        <div className="ml-auto flex items-center gap-3">
                            <LanguageToggle compact />
                            {actions}

                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button
                                        type="button"
                                        className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-left shadow-sm transition hover:border-slate-300"
                                    >
                                        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                                            {user.name
                                                .slice(0, 2)
                                                .toUpperCase()}
                                        </span>
                                        <span className="hidden sm:block">
                                            <span className="block text-sm font-semibold text-slate-900">
                                                {user.name}
                                            </span>
                                            <span className="block text-xs text-slate-500">
                                                {user.email}
                                            </span>
                                        </span>
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route('profile.edit')}>
                                        {t('profile')}
                                    </Dropdown.Link>
                                    <Dropdown.Link
                                        href={route('logout')}
                                        method="post"
                                        as="button"
                                    >
                                        {t('logout')}
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>

                    {showingMobileNav && (
                        <nav className="space-y-1 border-t border-slate-200 bg-white p-4 lg:hidden">
                            {navigation.map((item) => (
                                <NavItem key={item.name} item={item} mobile />
                            ))}
                        </nav>
                    )}
                </header>

                <main className="px-4 py-6 sm:px-6 lg:px-8">
                    {header && !title && (
                        <section className="mb-6 rounded-lg border border-slate-200 bg-white px-6 py-5 shadow-sm">
                            {header}
                        </section>
                    )}

                    {children}
                </main>
            </div>
        </div>
    );
}
