export type SITEMAP_ITEM = {
    url: string;
    lastmod: string;
};
export type RESULT_ITEM = {
    lastmod: string;
    url: string;
    id: string;
    tags: string[];
    logs: string[];
    stats: {
        all: number;
        referenced: number;
    };
    status: string;
    urls: string[];
};
export type RESULT = {
    host: string;
    details: Record<string, RESULT_ITEM>;
};
export type CREATE_ENTRY_OPTS = {
    noContent?: boolean;
};
