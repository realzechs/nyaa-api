import { Hono } from "hono";
import torrentRoutes from "./routes/torrentRoutes";

const app = new Hono();
app.route("/", torrentRoutes);

export default app;
