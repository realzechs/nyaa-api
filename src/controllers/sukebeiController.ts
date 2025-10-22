import { SukebeiService } from "../services/sukebeiService";
import { createTorrentController } from "./createTorrentController";

const { searchTorrents, viewTorrent } = createTorrentController(new SukebeiService());
export { searchTorrents, viewTorrent };
