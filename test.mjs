import fs from 'node:fs';
import assert from 'node:assert/strict';
for(const [file,l] of [['index.html','fr'],['en/index.html','en']]){
 const s=fs.readFileSync('dist/'+file,'utf8');
 assert(s.includes('lang="'+l+'"') && s.includes('application/ld+json'));
 for(const [,url] of s.matchAll(/(?:href|src)="([/#][^"]*)"/g)){
 if(url.startsWith('#'))assert(s.includes('id="'+url.slice(1)+'"'),url);
 else assert(fs.existsSync('dist'+url),url);
 }
 assert(fs.statSync('dist/CV-Lionel-'+l+'.pdf').size>10000);
}
for(const path of ['404.html','robots.txt','sitemap.xml'])assert(fs.existsSync('dist/'+path));
const {jobs}=JSON.parse(fs.readFileSync('src/data/profile.json','utf8'));
assert.equal(jobs.length,6);
for (const [i,file] of ['dist/index.html','dist/en/index.html'].entries()){
 const page=fs.readFileSync(file,'utf8');
 for(const job of jobs)for(const value of [job[0][i],job[2+i]])assert(page.includes(value),value);
}
