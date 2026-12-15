// 📦 external dependencies
import { LOG } from '@robert.tools/log';

// 🧩 types
import type { ProjectConfig, StaticAsset } from './index.d';

// ⚓ CONSTANTS
import { custom } from './custom.config';

LOG.OK('Loading project.config.ts...');

// creating assets map
const staticAssets: StaticAsset = custom.staticAssetsAuthoring.map((item) => ({
    [item.src]: item.dist,
}));

export const config: ProjectConfig = {
    CONFIG_ID: custom.configId,
    LOGO: custom.logo,
    MENU_ICON: custom.menuIcon,
    PROJECT_SLUG: custom.projectSlug,
    PROJECT_NAME: custom.projectName,
    OUTPUT_DIR: custom.outputDir,
    PATH_PREFIX: custom.pathPrefix,
    INCLUDES: custom.includes,
    DATA_DIR: custom.dataDir,
    DATA_PATH: custom.dataPath,
    PROJECT_DATA: custom.projectData,
    ENTRY_FILE: custom.entryFile,
    TEMPLATE_ENGINE: custom.templateEngine,
    PORT_VITE: custom.portVite,
    HOST_VITE: custom.hostVite,
    INPUT_CONTENT: custom.inputContent,
    LAYOUTS: custom.layouts,
    STATIC_ASSETS: staticAssets,
};
