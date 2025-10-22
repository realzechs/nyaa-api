import { Hono } from "hono";
import { createTorrentController } from "../controllers/createTorrentController";
import { NyaaService } from "../services/nyaaService";
import { SukebeiService } from "../services/sukebeiService";

const siteConfigs = [
    { prefix: "", service: new NyaaService() },
    { prefix: "/sukebei", service: new SukebeiService() },
];

const router = new Hono();

for (const { prefix, service } of siteConfigs) {
    const { searchTorrents, viewTorrent } = createTorrentController(service);

    const subRouter = new Hono();
    subRouter.get("/", searchTorrents);
    subRouter.get("/view/:id", viewTorrent);

    router.route(prefix, subRouter);
}

export default router;
