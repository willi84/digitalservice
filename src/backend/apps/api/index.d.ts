export type SITEMAP_ITEM = {
    url: string;
    lastmod: string;
};
export type LINK_ITEM = {
    lastCheck: string;
    url: string;
    status: string;
    logs: string[];
    type: string;
};
export type PAGE_ITEM = {
    lastmod: string;
    url: string;
    tags: string[];
    logs: string[];
    linkIDs: string[];
};

export type RESULT = {
    base: string;
    created: string;
    hosts: Record<string, string>;
    pages: Record<string, PAGE_ITEM>;
    links: Record<string, LINK_ITEM>;
};
export type CREATE_ENTRY_OPTS = {
    noContent?: boolean;
};
