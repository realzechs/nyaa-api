export enum TorrentType {
  DEFAULT = "default",
  REMAKE = "remake",
  TRUSTED = "trusted",
}

export interface TorrentItem {
  id: number;
  category: string;
  url: string;
  name: string;
  downloadUrl: string;
  magnet: string;
  size: string;
  date: string;
  seeders: number;
  leechers: number;
  downloads: number;
  type: TorrentType | string;
}

export interface Comment {
  author: string;
  time: string;
  text: string;
  image: string;
}

export interface FileItem {
  file: string;
  size: string | null;
  files: FileItem[] | null;
}

export interface TorrentResponse {
  title: string;
  category: string;
  uploader: string;
  uploaderProfile: string | null;
  website: string;
  size: string;
  date: string;
  seeders: number;
  leechers: number;
  completed: number;
  hash: string;
  magnet: string;
  comments: Comment[];
  description: string;
  filesList: FileItem[];
}

export interface SearchResponse {
  totalPage: number;
  page: number;
  torrents: TorrentItem[];
}


export enum TorrentSite {
  NYAA = "https://nyaa.si",
  SUKEBEI = "https://sukebei.nyaa.si",
}