const fs=require('fs'),vm=require('vm')
process.chdir(__dirname)
fs.mkdirSync('dist',{recursive:true})
const read=file=>fs.readFileSync(file,'utf8')
let page=read('src/index.template.html'),dict={}
for(const [,code] of page.matchAll(/src="locales\/(\w+)\.js"/g))
 dict[code]=JSON.parse(read('src/locales/'+code+'.js').trim().slice(15,-1))
const r=dict.en,esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;')
const machine={}
vm.runInNewContext(page.slice(page.indexOf('let art='),page.indexOf('const el=')),{machine})
page=page
.replace(/<script>[\s\S]*?<style>/,'<style>')
.replace(/<script>\s*let art=[\s\S]*?const el=/,()=>'<script>\nconst locales=new Map(Object.entries('+JSON.stringify(dict).replaceAll('<','\\u003c')+'))\nconst el=')
.replace(/(<g id="machine"[^>]*>)/,(_,tag)=>tag+machine.innerHTML)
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
 .replace(esc(r.riskNote),'In this example, scores below 30 allow automatic merging. Scores from 30 to 69 trigger an extra check. Scores above 69 require human review.')
 .replace('Try the simulator below to see how different thresholds would affect the decision.','The thresholds are shown below.')
if(page.includes('undefined')||page.includes(' src=')||!machine.innerHTML)throw Error('Incomplete preview')
fs.writeFileSync('dist/index.html',page)
