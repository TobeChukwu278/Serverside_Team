import type e = require("express");

const express = require('express');

const app: e.Application = express();

app.get('/', (req: e.Request, res: e.Response) => {
    res.send('Hello World!');
});

app.listen(8080, () => console.log('🚀 App running on http://localhost:8080'))
