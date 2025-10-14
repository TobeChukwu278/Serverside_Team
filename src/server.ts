import type e = require("express");

const express = require('express');


// import { createClient } from '@supabase/supabase-js'
// const supabaseUrl = 'https://vkxwxxitvbibwjqnibhi.supabase.co'
// const supabaseKey = process.env.SUPABASE_KEY
// const supabase = createClient(supabaseUrl, supabaseKey)

const app: e.Application = express();

app.get('/', (req: e.Request, res: e.Response) => {
    res.send('Hello World!');
});


// --- Pinger Service ---
// const PING_URL: string = 'https://YOUR_RENDER_SERVICE_URL.onrender.com';
const PING_URL: string = 'http://localhost:8080';
const INTERVAL_MS: number = 50 * 1000; // 50 seconds

/**
 * ping the target url end point and console log the result.
 * schedule the next ping using setTimeout.
 */
async function pingService(): Promise<void> {
    // check if the environment supports the fetch API (Node.js >= 18 or a browser environment).
    if (typeof fetch === 'undefined') {
        console.error('Error: fetch is not defined. Ensure you are using Node.js 18+ or install a polyfill.');
        // schedule the next ping even on error to keep trying
        setTimeout(pingService, INTERVAL_MS);
        return;
    }

    try {
        const response: Response = await fetch(PING_URL);

        if (response.ok) {
            console.log(`Successfully pinged service at ${new Date().toISOString()}. Status: ${response.status}`);
        } else {
            console.error(`Ping failed. Status: ${response.status} at ${new Date().toISOString()}`);
        }
    } catch (error) {
        // log network errors (e.g., DNS failure, connection refused)
        console.error('Error during ping:', (error as Error).message);
    }

    // schedule the next ping regardless of success/failure
    setTimeout(pingService, INTERVAL_MS);
}

// --- initialization ---

console.log(`Pinger started. Pinging ${PING_URL} every ${INTERVAL_MS / 1000} seconds.`);

// start the first ping
pingService();

app.listen(8080, () => console.log('🚀 App running on http://localhost:8080'))
