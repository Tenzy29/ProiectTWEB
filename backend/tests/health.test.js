import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import app from "../src/app.js";

test("GET /api/health returns status OK", async (t) => {
    const server = app.listen(0, "127.0.0.1");

    t.after(() => server.close());

    await once(server, "listening");

    const port = server.address().port;

    const response = await fetch(
        `http://127.0.0.1:${port}/api/health`
    );

    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.status, "OK");
    assert.equal(data.message, "Backend is running");
});