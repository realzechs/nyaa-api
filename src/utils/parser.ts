import { HTMLElement, parseHTML } from "linkedom";
import { TorrentItem, SearchResponse, TorrentResponse, TorrentType, Comment, FileItem } from "./types";

export function parseSearchPage(
  html: string,
  siteUrl: string,
  params: Record<string, string | number>
): SearchResponse {
  const { document } = parseHTML(html);
  const torrents: TorrentItem[] = [];

  const rows = document.querySelectorAll("div.table-responsive > table > tbody > tr");
  const pagination = document.querySelectorAll("ul.pagination > li");
  const searchInput = document.querySelector("#navbar > form > div > input");
  const search = searchInput?.getAttribute("value")?.trim();

  rows.forEach((row: HTMLElement) => {
    const block: string[] = [];

    const tds = row.querySelectorAll("td");
    tds.forEach((td) => {
      td.querySelectorAll("a").forEach((a: HTMLElement) => {
        const href = a.getAttribute("href")?.split("/").pop();
        if (!href.endsWith("#comments")) {
          block.push(href);

          const text = a.textContent?.trim();
          if (text) block.push(text);
        }

        const category = a.querySelector("img")?.getAttribute("alt")?.trim();
        if (category) block.push(category);
      });

      const text = td.textContent?.trim();
      if (text) block.push(text);
    });

    let type: TorrentType = TorrentType.DEFAULT;
    const className = row.getAttribute("class");
    if (className.includes("danger")) type = TorrentType.REMAKE;
    else if (className.includes("success")) type = TorrentType.TRUSTED;

    block.push(type);

    try {
      torrents.push({
        id: parseInt(block[2]),
        category: block[1],
        url: `${siteUrl}/view/${block[2]}`,
        name: block[3],
        downloadUrl: `${siteUrl}/download/${block[2]}`,
        magnet: block[6],
        size: block[7],
        date: block[8],
        seeders: parseInt(block[9] ?? "0"),
        leechers: parseInt(block[10] ?? "0"),
        downloads: parseInt(block[11] ?? "0"),
        type: block[12] as TorrentType,
      });
    } catch {
    }
  });

  let lastPage = 100;
  if (search.length > 0) {
    if (pagination.length === 0) {
      lastPage = 1;
    } else {
      const pageLinks = Array.from(pagination)
        .map((li) => (li as HTMLElement).querySelector("a")?.textContent?.trim())
        .filter(Boolean)
        .slice(-2);

      const pageNum = parseInt(pageLinks[0] ?? "1");
      lastPage = isNaN(pageNum) ? 1 : pageNum;
    }
  }

  return {
    totalPage: lastPage,
    page: parseInt(params.p as string) || 1,
    torrents,
  };
}
export function parseTorrentPage(html: string, siteUrl: string): TorrentResponse {
  const { document } = parseHTML(html);

  const title = document.querySelector("div.panel-heading > h3")?.textContent?.trim();
  const description = document.querySelector("#torrent-description")?.textContent?.trim();

  const meta: string[] = [];

  const metaDivs = document.querySelectorAll("div.panel-body > div > div.col-md-5");
  metaDivs.forEach((div: HTMLElement) => {
    const text = div.textContent?.trim();
    if (text) meta.push(text);
  });

  // Footer links (e.g., website)
  const footerLinks = document.querySelectorAll("div.panel-footer.clearfix > a");
  footerLinks.forEach((a: HTMLElement) => {
    const href = a.getAttribute("href");
    if (href) meta.push(href);
  });

  // --- Comments ---
  const comments: Comment[] = [];
  const commentPanels = document.querySelectorAll("#comments > #collapse-comments > div.comment-panel");
  commentPanels.forEach((commentEl: HTMLElement) => {
    const author = commentEl.querySelector(".text-default")?.textContent?.trim();
    const image = commentEl.querySelector(".avatar")?.getAttribute("src");
    const imageUrl = image === "/static/img/avatar/default.png" ? `${siteUrl}${image}` : image;
    const time = commentEl.querySelector(".comment-details")?.textContent?.trim();
    const text = commentEl.querySelector(".comment-body")?.textContent?.trim();
    comments.push({ author, image: imageUrl, text, time });
  });

  // --- File Tree ---
  const fileListEl = document.querySelector(".torrent-file-list");
  const fileTree: FileItem[] = fileListEl ? parseFileTree(fileListEl) : [];

  const magnet = document.querySelector("a.card-footer-item")?.getAttribute("href");

  return {
    title,
    description,
    magnet,
    category: meta[0],
    date: meta[1],
    uploader: meta[2],
    seeders: parseInt(meta[3] ?? "0"),
    website: meta[4],
    leechers: parseInt(meta[5] ?? "0"),
    size: meta[6],
    completed: parseInt(meta[7] ?? "0"),
    hash: meta[8],
    uploaderProfile: meta[2] === "Anonymous" ? null : `${siteUrl}/user/${meta[2]}`,
    comments,
    filesList: fileTree,
  };
}

function parseFileTree(element: HTMLElement): FileItem[] {
  const nodes: FileItem[] = [];

  const listEl = element.querySelector("ul");
  if (!listEl) return [];

  const lis = Array.from(listEl.children).filter(li => (li as HTMLElement).tagName === "LI");
  for (const li of lis) {
    const folderAnchor = (li as HTMLElement).querySelector("a.folder");
    if (folderAnchor) {
      const folderName = folderAnchor.textContent?.trim();
      const children = parseFileTree((li as HTMLElement));
      nodes.push({ file: folderName, size: null, files: children });
      continue;
    }

    const sizeSpan = (li as HTMLElement).querySelector("span.file-size");
    const rawSize = sizeSpan?.textContent?.trim();
    const size = rawSize.replace(/[()]/g, "");

    const liClone = (li as HTMLElement).cloneNode(true) as HTMLElement;
    sizeSpan?.remove();
    liClone.querySelectorAll("i.fa-file, span.file-size").forEach(n => n.remove());

    const fileName = liClone.textContent?.trim();
    nodes.push({ file: fileName, size, files: null });
  }

  return nodes;
}