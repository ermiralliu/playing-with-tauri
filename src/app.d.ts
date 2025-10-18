// src/app.d.ts (or wherever your ambient types are defined)

// Add Tauri API types here
declare module '@tauri-apps/api/*' {
    export * from '@tauri-apps/api/*';
}

// SvelteKit default types (ensure this is present for $lib, $app, etc.)
declare namespace App {
    // interface Locals {}
    // interface PageData {}
    // interface Error {}
    // interface Platform {}
}