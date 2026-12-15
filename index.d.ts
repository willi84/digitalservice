// exported shape (keeps legacy UPPER_CASE keys for compatibility)
export type ProjectConfig = {
    CONFIG_ID: string;
    LOGO: string;
    MENU_ICON: string;
    PROJECT_SLUG: string;
    PROJECT_NAME: string;
    OUTPUT_DIR: string;
    PATH_PREFIX: string;
    INCLUDES: string;
    DATA_DIR: string;
    DATA_PATH: string;
    PROJECT_DATA: string;
    ENTRY_FILE: string;
    TEMPLATE_ENGINE: string;
    PORT_VITE: number;
    HOST_VITE: string;
    INPUT_CONTENT: string;
    LAYOUTS: string;
    STATIC_ASSETS: Array<Record<string, string>>;
};
export type StaticAsset = Array<Record<string, string>>;
