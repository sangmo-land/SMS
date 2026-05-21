import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'signaldsk_locale';

const dictionaries = {
    en: {
        app_name: 'SignalDesk',
        tagline: 'Trusted SMS operations',
        provider: 'Provider',
        provider_placeholder: 'Twilio SMS API',
        provider_ready_note: 'Configured through secure server-side credentials.',
        nav_dashboard: 'Dashboard',
        nav_send_sms: 'Send SMS',
        nav_sms_history: 'SMS History',
        menu: 'Menu',
        profile: 'Profile',
        logout: 'Log Out',
        language: 'Language',
        english: 'English',
        french: 'Français',
        dashboard_title: 'Operations dashboard',
        dashboard_eyebrow: 'SignalDesk',
        sms_command_center: 'SMS command center',
        dashboard_headline: 'Send controlled messages from verified origins.',
        dashboard_copy:
            'Compose, track, and prepare provider-backed SMS delivery from networks and banks without letting users type unapproved sender names.',
        new_message: 'New message',
        active_origins: 'Active origins',
        networks_banks: '{{networks}} networks, {{banks}} banks',
        delivery_rate: 'Delivery rate',
        sent_or_delivered: 'Sent or delivered messages',
        ready: 'Ready',
        placeholder_service_installed: 'Twilio service configured',
        message_policy: 'Message policy',
        origin_clean_title: 'Origin names stay clean.',
        origin_clean_copy:
            'Every message is tied to a selected Network or Bank record. That gives you auditable sender origins today and room for new origin types later.',
        network: 'Network',
        bank: 'Bank',
        provider_ready: 'Provider-ready',
        total: 'Total',
        messages_created: 'Messages created',
        sent: 'Sent',
        pending: 'Pending',
        awaiting_provider_state: 'Awaiting provider state',
        failed: 'Failed',
        needs_attention: 'Needs attention',
        recent_activity: 'Recent activity',
        latest_attempts: 'Latest SMS attempts from your account.',
        view_all: 'View all',
        recipient: 'Recipient',
        origin: 'Origin',
        status: 'Status',
        date: 'Date',
        no_messages_yet: 'No messages yet.',
        compose_title: 'Compose message',
        compose_eyebrow: 'Send SMS',
        history: 'History',
        message_details: 'Message details',
        message_details_copy:
            'Choose a verified origin and write the content to send.',
        recipient_phone: 'Recipient phone',
        recipient_placeholder: 'Example: +237612345678',
        origin_type: 'Origin type',
        network_examples: 'Orange, MTN, Camtel',
        bank_examples: 'UBA, Ecobank, BICEC',
        verified_origin: 'Verified {{type}}',
        select_origin: 'Select an origin',
        sms_content: 'SMS content',
        content_placeholder: 'Type your SMS message here',
        message_preview: 'Message preview',
        from: 'Origin',
        select_origin_preview: 'Select origin',
        preview_placeholder: 'Your message preview appears here.',
        recipient_not_set: 'Not set',
        origin_record: 'Origin record',
        type: 'Type',
        name: 'Name',
        country: 'Country',
        any: 'Any',
        code: 'Code',
        none: 'None',
        not_selected: 'Not selected',
        sending: 'Sending...',
        cancel: 'Cancel',
        operations_log: 'Operations log',
        search: 'Search',
        search_placeholder: 'Recipient or message content',
        all_statuses: 'All statuses',
        delivered: 'Delivered',
        draft: 'Draft',
        all_origins: 'All origins',
        filter: 'Filter',
        reset: 'Reset',
        message_attempts: 'Message attempts',
        records_tracked: '{{count}} records tracked for your account.',
        content: 'Content',
        no_sms_found: 'No SMS messages found.',
        no_sms_found_copy: 'Create a new SMS or adjust your filters.',
        provider_pending: 'Pending',
        login_title: 'Log in',
        email: 'Email',
        password: 'Password',
        remember_me: 'Remember me',
        forgot_password: 'Forgot your password?',
        register_title: 'Register',
        confirm_password: 'Confirm Password',
        already_registered: 'Already registered?',
        confirm: 'Confirm',
        confirm_password_copy:
            'This is a secure area of the application. Please confirm your password before continuing.',
        forgot_password_title: 'Forgot Password',
        forgot_password_copy:
            'Forgot your password? No problem. Let us know your email address and we will email you a password reset link.',
        email_password_reset_link: 'Email Password Reset Link',
        reset_password_title: 'Reset Password',
        email_verification_title: 'Email Verification',
        email_verification_copy:
            'Thanks for signing up. Before getting started, please verify your email address by clicking the link we emailed to you.',
        verification_link_sent:
            'A new verification link has been sent to the email address you provided during registration.',
        resend_verification_email: 'Resend Verification Email',
        profile_information: 'Profile Information',
        profile_information_copy:
            "Update your account's profile information and email address.",
        email_unverified: 'Your email address is unverified.',
        resend_verification_prompt:
            'Click here to re-send the verification email.',
        verification_link_sent_short:
            'A new verification link has been sent to your email address.',
        save: 'Save',
        saved: 'Saved.',
        update_password: 'Update Password',
        update_password_copy:
            'Ensure your account is using a long, random password to stay secure.',
        current_password: 'Current Password',
        new_password: 'New Password',
        delete_account: 'Delete Account',
        delete_account_copy:
            'Once your account is deleted, all of its resources and data will be permanently deleted.',
        delete_account_confirm_title:
            'Are you sure you want to delete your account?',
        delete_account_confirm_copy:
            'Please enter your password to confirm you would like to permanently delete your account.',
    },
    fr: {
        app_name: 'SignalDesk',
        tagline: 'Opérations SMS fiables',
        provider: 'Fournisseur',
        provider_placeholder: 'API SMS Twilio',
        provider_ready_note:
            'Configuré via des identifiants sécurisés côté serveur.',
        nav_dashboard: 'Tableau de bord',
        nav_send_sms: 'Envoyer un SMS',
        nav_sms_history: 'Historique SMS',
        menu: 'Menu',
        profile: 'Profil',
        logout: 'Déconnexion',
        language: 'Langue',
        english: 'English',
        french: 'Français',
        dashboard_title: 'Tableau de bord',
        dashboard_eyebrow: 'SignalDesk',
        sms_command_center: 'Centre de commande SMS',
        dashboard_headline:
            'Envoyez des messages contrôlés depuis des origines vérifiées.',
        dashboard_copy:
            'Rédigez, suivez et préparez l’envoi SMS via fournisseur depuis des réseaux et des banques, sans permettre aux utilisateurs de saisir des noms d’expéditeur non validés.',
        new_message: 'Nouveau message',
        active_origins: 'Origines actives',
        networks_banks: '{{networks}} réseaux, {{banks}} banques',
        delivery_rate: 'Taux de livraison',
        sent_or_delivered: 'Messages envoyés ou livrés',
        ready: 'Prêt',
        placeholder_service_installed: 'Service Twilio configuré',
        message_policy: 'Politique des messages',
        origin_clean_title: 'Les noms d’origine restent propres.',
        origin_clean_copy:
            'Chaque message est lié à un enregistrement Réseau ou Banque. Vous obtenez des origines auditables aujourd’hui et de la place pour de nouveaux types demain.',
        network: 'Réseau',
        bank: 'Banque',
        provider_ready: 'Fournisseur prêt',
        total: 'Total',
        messages_created: 'Messages créés',
        sent: 'Envoyé',
        pending: 'En attente',
        awaiting_provider_state: 'En attente du fournisseur',
        failed: 'Échoué',
        needs_attention: 'Nécessite une action',
        recent_activity: 'Activité récente',
        latest_attempts: 'Dernières tentatives SMS de votre compte.',
        view_all: 'Tout voir',
        recipient: 'Destinataire',
        origin: 'Origine',
        status: 'Statut',
        date: 'Date',
        no_messages_yet: 'Aucun message pour le moment.',
        compose_title: 'Composer un message',
        compose_eyebrow: 'Envoyer un SMS',
        history: 'Historique',
        message_details: 'Détails du message',
        message_details_copy:
            'Choisissez une origine vérifiée et rédigez le contenu à envoyer.',
        recipient_phone: 'Téléphone du destinataire',
        recipient_placeholder: 'Exemple : +237612345678',
        origin_type: 'Type d’origine',
        network_examples: 'Orange, MTN, Camtel',
        bank_examples: 'UBA, Ecobank, BICEC',
        verified_origin: '{{type}} vérifiée',
        select_origin: 'Sélectionner une origine',
        sms_content: 'Contenu du SMS',
        content_placeholder: 'Saisissez votre message SMS ici',
        message_preview: 'Aperçu du message',
        from: 'Origine',
        select_origin_preview: 'Sélectionner une origine',
        preview_placeholder: 'L’aperçu de votre message apparaît ici.',
        recipient_not_set: 'Non défini',
        origin_record: 'Fiche origine',
        type: 'Type',
        name: 'Nom',
        country: 'Pays',
        any: 'Tous',
        code: 'Code',
        none: 'Aucun',
        not_selected: 'Non sélectionné',
        sending: 'Envoi...',
        cancel: 'Annuler',
        operations_log: 'Journal opérationnel',
        search: 'Recherche',
        search_placeholder: 'Destinataire ou contenu du message',
        all_statuses: 'Tous les statuts',
        delivered: 'Livré',
        draft: 'Brouillon',
        all_origins: 'Toutes les origines',
        filter: 'Filtrer',
        reset: 'Réinitialiser',
        message_attempts: 'Tentatives de message',
        records_tracked: '{{count}} enregistrements suivis pour votre compte.',
        content: 'Contenu',
        no_sms_found: 'Aucun SMS trouvé.',
        no_sms_found_copy: 'Créez un nouveau SMS ou ajustez vos filtres.',
        provider_pending: 'En attente',
        login_title: 'Connexion',
        email: 'Email',
        password: 'Mot de passe',
        remember_me: 'Se souvenir de moi',
        forgot_password: 'Mot de passe oublié ?',
        register_title: 'Inscription',
        confirm_password: 'Confirmer le mot de passe',
        already_registered: 'Déjà inscrit ?',
        confirm: 'Confirmer',
        confirm_password_copy:
            'Ceci est une zone sécurisée de l’application. Veuillez confirmer votre mot de passe avant de continuer.',
        forgot_password_title: 'Mot de passe oublié',
        forgot_password_copy:
            'Mot de passe oublié ? Aucun problème. Indiquez votre adresse email et nous vous enverrons un lien de réinitialisation.',
        email_password_reset_link: 'Envoyer le lien de réinitialisation',
        reset_password_title: 'Réinitialiser le mot de passe',
        email_verification_title: 'Vérification email',
        email_verification_copy:
            'Merci pour votre inscription. Avant de commencer, veuillez vérifier votre adresse email en cliquant sur le lien envoyé.',
        verification_link_sent:
            'Un nouveau lien de vérification a été envoyé à l’adresse email fournie lors de l’inscription.',
        resend_verification_email: 'Renvoyer l’email de vérification',
        profile_information: 'Informations du profil',
        profile_information_copy:
            'Mettez à jour les informations de votre compte et votre adresse email.',
        email_unverified: 'Votre adresse email n’est pas vérifiée.',
        resend_verification_prompt:
            'Cliquez ici pour renvoyer l’email de vérification.',
        verification_link_sent_short:
            'Un nouveau lien de vérification a été envoyé à votre adresse email.',
        save: 'Enregistrer',
        saved: 'Enregistré.',
        update_password: 'Modifier le mot de passe',
        update_password_copy:
            'Utilisez un mot de passe long et aléatoire pour sécuriser votre compte.',
        current_password: 'Mot de passe actuel',
        new_password: 'Nouveau mot de passe',
        delete_account: 'Supprimer le compte',
        delete_account_copy:
            'Une fois votre compte supprimé, toutes ses ressources et données seront supprimées définitivement.',
        delete_account_confirm_title:
            'Voulez-vous vraiment supprimer votre compte ?',
        delete_account_confirm_copy:
            'Veuillez saisir votre mot de passe pour confirmer la suppression définitive de votre compte.',
    },
};

const LanguageContext = createContext(null);

function interpolate(value, replacements = {}) {
    return Object.entries(replacements).reduce(
        (text, [key, replacement]) =>
            text.replaceAll(`{{${key}}}`, replacement),
        value,
    );
}

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState(() => {
        if (typeof window === 'undefined') {
            return 'en';
        }

        return localStorage.getItem(STORAGE_KEY) || 'en';
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, language);
        document.documentElement.lang = language;
    }, [language]);

    const value = useMemo(
        () => ({
            language,
            locale: language === 'fr' ? 'fr-FR' : 'en-US',
            setLanguage: setLanguageState,
            t(key, replacements) {
                const text =
                    dictionaries[language]?.[key] ??
                    dictionaries.en[key] ??
                    key;

                return interpolate(text, replacements);
            },
        }),
        [language],
    );

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);

    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }

    return context;
}
