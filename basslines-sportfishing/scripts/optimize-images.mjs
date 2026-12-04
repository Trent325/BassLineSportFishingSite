import sharp from 'sharp';import {readdir,mkdir} from 'node:fs/promises';import path from 'node:path';
await mkdir('public/images',{recursive:true});
for(const folder of ['public','public/gallery']){for(const file of await readdir(folder)){if(!/\.(jpg|jpeg|png)$/i.test(file))continue;await sharp(path.join(folder,file)).rotate().resize({width:1800,withoutEnlargement:true}).webp({quality:78}).toFile(`public/images/${path.parse(file).name}.webp`);}}
