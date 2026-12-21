const fs=require('fs'),vm=require('vm')
process.chdir(__dirname)
fs.mkdirSync('dist',{recursive:true})
const read=file=>fs.readFileSync(file,'utf8')
let page=read('src/index.template.html'),dict={}
for(const [,code] of page.matchAll(/src="locales\/(\w+)\.js"/g))
 dict[code]=JSON.parse(read('src/locales/'+code+'.js').trim().slice(15,-1))
const r=dict.en,esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;')
const roadmapRows=read('src/roadmap.md').split('\n').filter(line=>line.startsWith('|')).slice(2)
if(!roadmapRows.length)throw Error('Missing roadmap rows in src/roadmap.md')
const roadmap=roadmapRows.map(line=>{
 const cells=line.split('|').slice(1,-1).map(cell=>cell.trim())
 const [target,status,summary]=cells
 if(cells.length!==3||!/^\d+\.\d+\.(?:\d+|x)$/.test(target)||!summary)throw Error('Invalid roadmap row: '+line)
 const statusKey='roadmap'+status
 const summaryKey='roadmap_'+target.replaceAll('.','_')
 for(const [code,messages] of Object.entries(dict)){
  const translation=code==='en'?summary:messages.roadmapSummaries?.[target]
  if(!translation||!Object.hasOwn(messages,statusKey))throw Error('Missing roadmap copy for '+target+' ('+code+')')
  messages[summaryKey]=translation
 }
 return '<tr><th scope="row">'+target+'</th><td data-i18n="'+statusKey+'"></td><td data-i18n="'+summaryKey+'"></td></tr>'
}).join('\n')
for(const messages of Object.values(dict))delete messages.roadmapSummaries
const machine={}
vm.runInNewContext(page.slice(page.indexOf('let art='),page.indexOf('const el=')),{machine})
page=page
.replace(/<script>[\s\S]*?<style>/,'<style>')
.replace(/<script>\s*let art=[\s\S]*?const el=/,()=>'<script>\nconst locales=new Map(Object.entries('+JSON.stringify(dict).replaceAll('<','\\u003c')+'))\nconst el=')
.replace(/(<g id="machine"[^>]*>)/,(_,tag)=>tag+machine.innerHTML)
.replace('<!-- roadmap rows -->',()=>roadmap)
.replace(/(data-i18n="(\w+)">)</g,(_,tag,k)=>tag+esc(r[k])+'<')

.replace('aria-label="Dumb Factory"','aria-label="'+r.illustration+'"')
// Static content is replaced only once the interactive UI is initialized.
const story=r.flow.map(([name,title,body],i)=>
 '<small>0'+(i+1)+' / '+esc(name)+'</small><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p>'
).join('\n')
const screen=r.views.map(([title,...lines])=>{
 const rows=lines.map((line,i)=>{
  const tag=i?'td':'th'
  return '<tr>'+line.split('|').map(v=>'<'+tag+'>'+esc(v)+'</'+tag+'>').join('')+'</tr>'
 })
 return '<div class="snapshot"><h3>'+esc(title)+'</h3><table>'+rows.join('')+'</table></div>'
}).join('\n')
const fallback={story,screen,advance:r.next,rv:24,lv:30,hv:69,score:24,
 decision:r.decisions[0],reason:r.reasons[0].replace('{low}',30)}
for(const [id,value] of Object.entries(fallback)){
 page=page.replace(new RegExp('(id="'+id+'"[^>]*>)<'),(_,tag)=>tag+value+'<')
}
page=page.replace(esc(r.tryRisk),'Explore Change Risk ↓')
 .replace(esc(r.riskLabel),'03 / CHANGE RISK · EXAMPLE')
 .replace(esc(r.riskNote),'This hypothetical example uses two thresholds. Scores below 30 allow automatic merging. Scores from 30 to 69 trigger an extra check. Scores above 69 require human review.')
if(page.includes('undefined')||page.includes(' src=')||!machine.innerHTML)throw Error('Incomplete preview')
fs.copyFileSync('src/favicon.svg','dist/favicon.svg')
fs.writeFileSync('dist/index.html',page)
