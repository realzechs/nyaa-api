import { parseSearchPage, parseTorrentPage } from "../utils/parser";
import { TorrentResponse } from "../utils/types";

export abstract class BaseTorrentService {
    protected abstract baseUrl: string;

    async search(params: Record<string, string | number>): Promise<any> {
        const url = new URL(this.baseUrl);

        for (const [key, value] of Object.entries(params)) {
            url.searchParams.set(key, String(value));
        }

        console.log(`[${this.constructor.name}] Fetching URL:`, url.toString());

        const res = await fetch(url.toString());
        if (!res.ok) {
            console.error(`[${this.constructor.name}] Fetch failed:`, res.status, res.statusText);
            throw new Error(`Failed to fetch from ${this.baseUrl}: ${res.status}`);
        }

        const html = await res.text();
        return parseSearchPage(html, this.baseUrl, params);
    }

    async view(id: string): Promise<TorrentResponse> {
        const url = `${this.baseUrl}/view/${id}`;
        console.log(`[${this.constructor.name}] Fetching details from:`, url);

        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to fetch details: ${res.status}`);

        const html = await res.text();
        return parseTorrentPage(html, this.baseUrl);
    }
}
