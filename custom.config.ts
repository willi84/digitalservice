const base = 'src';
const relativeBase = './..';

const inputContent = `${base}/frontend/pages`;
const outputDir = '_site';
const clientDir = `${base}/frontend`;
const pathPrefix = '/';

const templates = `${relativeBase}/templates`;
const includes = `${templates}/_includes`;
const layouts = templates;

const dataDir = `${relativeBase}/../_data`;
const dataPath = 'src/_data';

const projectData = 'items';

const entryFile = `${clientDir}/main.ts`;
const templateEngine = 'njk';

const hostnameDev = 'localhost';
const portVite = 3000;
const hostVite = `http://${hostnameDev}:${portVite}`;

const projectSlug = 'digitalservice';
const logo = 'logo.svg';
const menuIcon = 'burger.svg';
const projectName = 'digitalservice';
const configId = 'digitalservice';

// source → dist pairs (authoring format)
const staticAssetsAuthoring: Array<{ src: string; dist: string }> = [
    { src: './src/stations', dist: 'stations' },
    { src: './src/frontend/assets/', dist: 'assets' },
    {
        src: './src/frontend/manifest.webmanifest',
        dist: 'manifest.webmanifest',
    },
    // { src: './src/frontend/sw.js', dist: 'sw.js' },
];

export const custom = {
    inputContent,
    outputDir,
    clientDir,
    pathPrefix,
    templates,
    includes,
    layouts,
    dataDir,
    dataPath,
    projectData,
    entryFile,
    templateEngine,
    hostnameDev,
    portVite,
    hostVite,
    projectSlug,
    logo,
    menuIcon,
    projectName,
    configId,
    staticAssetsAuthoring,
};
