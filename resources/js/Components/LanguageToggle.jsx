import { useLanguage } from '@/i18n';

export default function LanguageToggle({ compact = false }) {
    const { language, setLanguage, t } = useLanguage();

    return (
        <div
            className={`inline-flex items-center rounded-lg border border-slate-200 bg-white p-1 shadow-sm ${
                compact ? '' : 'gap-1'
            }`}
            aria-label={t('language')}
        >
            {[
                ['en', 'EN', t('english')],
                ['fr', 'FR', t('french')],
            ].map(([value, label, title]) => (
                <button
                    key={value}
                    type="button"
                    title={title}
                    onClick={() => setLanguage(value)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
                        language === value
                            ? 'bg-slate-950 text-white'
                            : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
