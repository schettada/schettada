import {statSync,writeFileSync,readFileSync} from 'node:fs';
const mtime=statSync('public/index.html').mtime.toISOString();
writeFileSync('public/modified.js','window.indexModified="'+mtime+'";\n');
writeFileSync('public/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://schettada.com/</loc><lastmod>'+mtime+'</lastmod></url></urlset>\n');
const files = Object.fromEntries(['index.html','robots.txt','modified.js','sitemap.xml'].map(name=>['/'+name,readFileSync('public/'+name,'utf8')]));
writeFileSync('bundle.mjs','const files='+JSON.stringify(files)+';\n'+readFileSync('worker.js','utf8'));
