import { FS } from '@robert.tools/fs';
import { LOG } from '@robert.tools/log';

FS.writeFile('src/_data/_test.json', JSON.stringify({ hello: 'woooorld!' }));
LOG.INFO('💰 Test JSON file written successfullyy.');
