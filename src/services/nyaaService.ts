import { TorrentSite } from "../utils/types";
import { BaseTorrentService } from "./torrentService";

export class NyaaService extends BaseTorrentService {
  protected baseUrl = TorrentSite.NYAA;
}
