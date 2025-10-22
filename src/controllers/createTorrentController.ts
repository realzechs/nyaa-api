import { Context } from "hono";
import { BaseTorrentService } from "../services/torrentService";

export function createTorrentController(service: BaseTorrentService) {
  return {
    searchTorrents: async (c: Context) => {
      const queryParams = c.req.query() as Record<string, string>;
      console.log(`[${service.constructor.name}] Received query:`, queryParams);

      try {
        const data = await service.search(queryParams);
        return c.json({ success: true, data });
      } catch (err: any) {
        console.error(`[${service.constructor.name}] Error:`, err);
        return c.json({ success: false, error: err.message }, 500);
      }
    },

    viewTorrent: async (c: Context) => {
      const id = c.req.param("id");
      const data = await service.view(id);
      return c.json(data);
    },
  };
}
