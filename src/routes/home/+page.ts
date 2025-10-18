import { invoke } from '@tauri-apps/api/core';
import type { PageLoad } from './$types'; // <--- This line is mandatory
import { greet } from '$lib/tauri.service';

export const load: PageLoad = async () => {
    let message = 'Initial message (before Rust call)';
    const name = 'SvelteKit Load Function';

    try {
        // 2. Call the Rust command 'greet' asynchronously
        // The first argument is the command name (must match Rust's #[tauri::command] function name)
        // The second argument is an object of parameters (keys must match Rust function argument names)
        const greeting: string = await greet(name);

        message = greeting; // Update the message with the result from Rust

    } catch (error) {
        console.error('Error calling Rust command:', error);
        message = `Error: ${error}`;
    }

    // 3. Return the data to the Svelte component (+page.svelte)
    return {
        greetingMessage: message,
    };
};
