import { NyaaService } from "../services/nyaaService";
import { createTorrentController } from "./createTorrentController";

const { searchTorrents, viewTorrent } = createTorrentController(new NyaaService());
export { searchTorrents, viewTorrent };