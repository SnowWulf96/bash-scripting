import {mkdir,rm,copyFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url),dist=new URL('dist/',root);
await rm(dist,{recursive:true,force:true});await mkdir(dist,{recursive:true});
for(const file of ['index.html','styles.css','app.js','course.js','curriculum.js','progress.js','scenario.js','learning-notes.js','concepts.js','favicon.svg'])await copyFile(new URL(file,root),new URL(file,dist));
console.log('Built 10 static assets in dist/.');
