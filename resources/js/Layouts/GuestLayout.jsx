import ApplicationLogo from '@/Components/ApplicationLogo';
import LanguageToggle from '@/Components/LanguageToggle';
import { useLanguage } from '@/i18n';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    const { t } = useLanguage();

    return (
        <div className="flex min-h-screen flex-col items-center bg-slate-100 px-4 pt-6 sm:justify-center sm:pt-0">
            <div className="absolute right-4 top-4">
                <LanguageToggle />
            </div>

            <div className="text-center">
                <Link href="/">
                    <ApplicationLogo className="mx-auto h-16 w-16 fill-current text-slate-900" />
                </Link>
                <p className="mt-3 text-lg font-bold text-slate-950">
                    {t('app_name')}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-500">
                    {t('tagline')}
                </p>
            </div>

            <div className="mt-6 w-full overflow-hidden rounded-lg border border-slate-200 bg-white px-6 py-5 shadow-sm sm:max-w-md">
                {children}
            </div>
        </div>
    );
}
