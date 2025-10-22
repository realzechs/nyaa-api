import { Hono } from "hono";
import { cors } from "hono/cors";
import torrentRoutes from "./routes/torrentRoutes";

const app = new Hono();

app.use("*", cors({
    origin: "*",
    allowMethods: ["GET", "OPTIONS"],
    allowHeaders: ["*"],
    maxAge: 86400,
}));

app.route("/", torrentRoutes);

app.onError((err, c) => {
    console.error("[GlobalError]", err);
    return c.json({ success: false, error: err.message }, 500);
});

export default app;
