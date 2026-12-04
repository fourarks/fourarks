/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_CONTACT_WEBHOOK: string;
    readonly VITE_TURNSTILE_SITE_KEY?: string; // public half of the assistant bot check
    // Add more environment variables here as needed
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
