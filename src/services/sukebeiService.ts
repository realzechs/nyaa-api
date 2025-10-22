import { TorrentSite } from "../utils/types";
import { BaseTorrentService } from "./torrentService";

export class SukebeiService extends BaseTorrentService {
  protected baseUrl = TorrentSite.SUKEBEI;
}