import fs from 'node:fs';
import crypto from 'node:crypto';
import {marked} from 'marked';
const source=fs.readFileSync('source.md','utf8');
const tokens=marked.lexer(source,{gfm:true});
const sections=[{id:0,title:'Evidence limitations — read first',tokens:[]}];
for(const token of tokens){if(token.type==='heading'&&token.depth===2){sections.push({id:Number(token.text.match(/^\d+/)[0]),title:token.text.replace(/^\d+\.\s*/,''),tokens:[]});}else sections.at(-1).tokens.push(token);}
const tables={};
const plain=html=>html.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g,' ').trim();
for(const sec of sections){let counter=0;sec.blocks=sec.tokens.filter(t=>t.type!=='space').map((t,i)=>{const block={id:`s${sec.id}-b${i}`,type:t.type,html:marked.parser([t]),raw:t.raw,text:plain(marked.parser([t]))};if(t.type==='table'){const id=`s${sec.id}-t${++counter}`;tables[id]={id,section:sec.id,headers:t.header.map(c=>marked.parseInline(c.text)),rows:t.rows.map(row=>row.map(c=>marked.parseInline(c.text)))};block.table=id;}return block;});sec.text=sec.blocks.map(b=>b.text).join('\n');delete sec.tokens;}
const links=[...source.matchAll(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g)];const refs=new Map();for(const [,label,url] of links){if(!refs.has(url))refs.set(url,{label,url,sections:[]});const r=refs.get(url);r.sections=sections.filter(sec=>sec.blocks.some(b=>b.raw.includes(url))).map(s=>s.id);}
const data={sections,tables,refs:[...refs.values()],sourceHtml:marked.parse(source),sourceHash:crypto.createHash('sha256').update(source).digest('hex'),sourceWords:source.split(/\s+/).length};
fs.writeFileSync('data.js','window.REVIEW='+JSON.stringify(data).replace(/<\/script/gi,'<\\/script')+';\n');
fs.writeFileSync('review.md',source);
console.log(JSON.stringify({sections:sections.length,tables:Object.keys(tables).length,rows:Object.values(tables).reduce((n,t)=>n+t.rows.length,0),references:refs.size,sourceHash:data.sourceHash}));
