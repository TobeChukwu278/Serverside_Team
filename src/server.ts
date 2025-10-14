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

app.listen(8080, () => console.log('🚀 App running on http://localhost:8080'))
