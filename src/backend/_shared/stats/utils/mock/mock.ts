import { getHostname } from '@robert.tools/uri';

type MOCK_URL = {
    status: string;
    content: string;
    header: { status: string };
};

export const mockUrl = (items: Record<string, MOCK_URL>, url: string) => {
    const hostname = getHostname(url);
    const item = items[hostname] || { status: '404', content: '' };
    const response = {
        ...item,
        header: { status: item.status },
    };
    return response;
};
