const fs=require('fs'),vm=require('vm'),assert=require('assert'),html=fs.readFileSync('dist/index.html','utf8')
function node(){return {children:[],style:{},dataset:{},appendChild(b){this.children.push(b)},firstChild:{},lastChild:{},setAttribute(k,v){this[k]=v},classList:{toggle(){return true}},insertRow:node,replaceChildren(...args){this.children=args}}}
for(const [lang,stored,expected] of [['ru-RU',null,'ru'],['en-GB',null,'en'],['pl-PL',null,'en'],['ru','en','en'],['fr','ru','ru'],['ru','bad','ru'],['ru-RU','blocked','ru']]){
let saved=stored,ids={},labels=Array.from(html.matchAll(/data-i18n="(.*?)"/g),m=>({dataset:{i18n:m[1]}}))
for(const [,k] of html.matchAll(/id="(.*?)"/g))ids[k]=node()
ids.riskValue.value=24;ids.low.value=30;ids.high.value=69
const document={getElementById:k=>ids[k],documentElement:{dataset:{}},querySelectorAll:()=>labels,querySelector:node,createElement:node}
let c=vm.createContext({document,machine:ids.machine,navigator:{languages:[lang]},localStorage:{getItem(k){if(k.endsWith("theme"))return lang==="fr"?"light":null;if(stored==='blocked')throw Error();return saved},setItem(k,v){if(stored==='blocked')throw Error();saved=v}}})
for(const [,src,body] of html.matchAll(/<script(?: src="(.*?)")?>([\s\S]*?)<\/script>/g)){document.currentScript={src};vm.runInContext(src?fs.readFileSync(src,'utf8'):body,c)}
assert.equal(document.documentElement.lang,expected)
assert(labels.every(n=>n.textContent))
assert(vm.runInContext("JSON.stringify(Object.keys(locales.get('ru')))===JSON.stringify(Object.keys(locales.get('en')))",c))
ids.advance.onclick();ids.views.children[3].onclick();ids.theme.onclick();ids.riskValue.value=84;ids.riskValue.oninput()
for(let b of ids.languages.children){b.onclick();assert.equal(document.documentElement.lang,b.lang);assert.equal(ids.score.textContent,84);assert.equal(ids.steps.children[1].className,'active');assert.equal(ids.views.children[3].className,'active');assert.equal(document.documentElement.dataset.theme,lang==='fr'?'dark':'light');assert(ids.theme['aria-label'].length>5);if(stored!=='blocked')assert.equal(saved,b.lang)}
ids.theme.onclick();assert.equal(document.documentElement.dataset.theme,lang==='fr'?'light':'dark');console.log(lang,stored,'OK')}

const staticPage=html.replace(/<script>[^]*?<\/script>/g,'')
const staticDashboard=staticPage.match(/<section id="dashboard">([^]*?)<\/section>/)[1]
assert.equal(staticDashboard.match(/<table>/g).length,5)
const staticRoadmap=staticPage.match(/<section id="roadmap"[^>]*>([^]*?)<\/section>/)[1]
const targets=Array.from(staticRoadmap.matchAll(/<th scope="row">([^<]+)<\/th>/g),match=>match[1])
const sourceTargets=Array.from(fs.readFileSync('src/roadmap.md','utf8').matchAll(/^\| (\d[^|]*?) \|/gm),match=>match[1])
assert(targets.length>0)
assert.deepEqual(targets,sourceTargets)
assert.equal(new Set(targets).size,targets.length)
assert(staticPage.includes('href="#roadmap" data-i18n="roadmap">Roadmap</a>'))
assert(staticPage.includes('The changes reach main'))
assert(!staticPage.includes('../index.html'))
assert(!staticPage.includes(' src='))
assert(!/data-i18n="[^"]+"></.test(staticPage))
assert(staticPage.includes('The maintainer merges PR #58'))
assert(staticPage.includes('This hypothetical example uses two thresholds.'))
assert(staticPage.includes('Planned for 0.1.0'))
assert(!staticPage.includes('The factory merges PR'))
