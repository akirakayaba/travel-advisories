import express from "express";
import cors from "cors";
import { readFile } from "node:fs/promises";
import { refreshDatabase, retrieveAlerts } from './data.js';
import env from "./env.js";
import * as db from "./db.js";
import { DATABASE_NAME, ALERTS_COLLECTION } from "./data.js";
import { ObjectId } from "mongodb";

// The Express application object
const app = express();

// Configure Express APIs Middleware
app.use(express.json()); // Parse JSON bodies
app.use(cors()); // Handle CORS headers
app.use(express.static('public'));
// Configure our own custom middlware to log every request
app.use((req, _res, next) => {
    const timestamp = new Date(Date.now());
    console.warn(`[${timestamp.toDateString()} ${timestamp.toTimeString()}] / ${timestamp.toISOString()}`);
    console.log(req.method, req.hostname, req.path);
    console.log('headers:', req.headers);
    console.log('query:', req.query);
    console.log('body:', req.body);
    next();
});


// Endpoint Definitions
app.get('/about', (_request, response) => {
    response.sendFile("package.json", { root: '.' });
});

app.get('/alerts', async (_request, response) => {
    let alerts = await retrieveAlerts();
    response.json(alerts);
});

app.get('/about/:what', async (request, response) => {
    // Read the route params
    const field_key = request.params.what;

    let responseJson = {};
    try {
        // Read the package.json file, then convert into a JSON object to read a single field
        let pjFile = await readFile("package.json");
        let pjText = await pjFile.toString();
        let pjObject = await JSON.parse(pjText);

        // Extract the field of :what
        let value = pjObject[field_key];

        // Create a JSON object to responde with
        responseJson[field_key] = value;
    }
    catch (e) {
        console.error(e);
        response.sendStatus(500);
    }

    response.json(responseJson);
});

app.post('/db/refresh', async (_request, response) => {
    try {
        await refreshDatabase();
        response.sendStatus(200);
    }
    catch (e) {
        console.error(e);
        response.sendStatus(500);
    }
});

//alert functions
//get function to retreive all bookmarked alerts from the database
app.get("/alerts/bookmarked", async (_req, res) => {
    try {
        const context = await db.initDatabase(env.DB_URI);

        const results = await context
            .db(DATABASE_NAME)
            .collection(ALERTS_COLLECTION)
            .find({ bookmarked: true })
            .toArray();

        context.close();
        res.json(results);
    }
    catch (e) {
        console.error(e);
        res.sendStatus(500);
    }
});
//post fucntion to update the bookmark status of an alert in the database
app.post("/alerts/:id/bookmark", async (req, res) => {
    const alertId = req.params.id;
    const { bookmarked } = req.body;

    if (typeof bookmarked !== "boolean") {
        return res.status(400).json({ error: "bookmarked must be true or false" });
    }

    try {
        const context = await db.initDatabase(env.DB_URI);

        const result = await context
            .db(DATABASE_NAME)
            .collection(ALERTS_COLLECTION)
            .updateOne(
                { _id: new ObjectId(alertId) },
                { $set: { bookmarked } }
            );

            console.log(context)
        context.close();

        if (result.matchedCount === 0) {
            return res.status(404).json({ error: "Alert not found" });
        }

        res.json({ id: alertId, bookmarked });
    }
    catch (e) {
        console.error(e);
        res.sendStatus(500);
    }
});
//get function to retreive a single alert from the database wiht all its fields
app.get("/alerts/:id/bookmark", async (_req, res) => {
    try {
        const alertId = _req.params.id;
        const context = await db.initDatabase(env.DB_URI);

        const results = await context
            .db(DATABASE_NAME)
            .collection(ALERTS_COLLECTION)
            .findOne({ _id: new ObjectId( alertId) });

        context.close();
        res.json(results);
    }
    catch (e) {
        console.error(e);
        res.sendStatus(500);
    }
});

const startServer = (port) => {
    app.listen(port, console.warn(`Listening on port ${port}`));
};

console.log('Completed API setup.');

export {
    startServer
}