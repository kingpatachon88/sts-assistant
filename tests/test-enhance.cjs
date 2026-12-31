const vm=require('node:vm'), fs=require('node:fs'), assert=require('node:assert/strict');
const path=require('node:path');
class E {
  constructor(tag,t='') {this.tagName=tag.toUpperCase();this.children=[];this.attrs={};this.style={};this.colSpan=this.rowSpan=1;this.listeners={};if(t)this.children=[{textContent:t,parent:this}];}
  set textContent(t){this.children=t?[{textContent:t,parent:this}]:[];}
  get textContent(){return this.children.map(x=>x.textContent).join('');}
  get firstChild(){return this.children[0]||null;}
  setAttribute(k,v){this.attrs[k]=v;}
  appendChild(e){if(e.parent)e.parent.children.splice(e.parent.children.indexOf(e),1);e.parent=this;this.children.push(e);return e;}
  prepend(e){this.appendChild(e);this.children.unshift(this.children.pop());}
  remove(){if(this.parent)this.parent.children.splice(this.parent.children.indexOf(this),1);}
  querySelector(q){return this.children.find(n=>n.tagName&&q.split(',').map(x=>x.toUpperCase()).includes(n.tagName))||null;}
  addEventListener(k,v){this.listeners[k]=v;}
}
const body=new E('body'), row=(...cells)=>({cells}), td=t=>new E('td',t), th=t=>new E('th',t);
let tables=[{rows:[row(th('#'),th('Nom')),row(td('1'),td('Test'))]}],changed;
const marker='data-sts-voiture-hiver2027';
const document={body,documentElement:{},querySelectorAll:()=>tables,
 querySelector:()=>tables.flatMap(t=>t.rows).flatMap(r=>r.cells).flatMap(c=>c.children).find(e=>e.attrs&&e.attrs[marker]),
 getElementById:id=>body.children.find(x=>x.id===id),createElement:tag=>new E(tag)};
const ctx={window:{},location:{protocol:'https:',hostname:'ws.sts.qc.ca',port:'8443',pathname:'/chauffeur/'},document,MutationObserver:class{constructor(cb){changed=cb}observe(){}},requestAnimationFrame:f=>f()};
const script=fs.readFileSync(path.join(__dirname,'../app/src/main/assets/enhance.js'),'utf8');
vm.runInNewContext(script,ctx);
let panel=body.firstChild;assert.equal(panel.id,'sts-test-hiver-2027');
assert.deepEqual(panel.children.filter(e=>e.tagName==='A').map(e=>e.href),['https://voitures.sts.local/fiche/59','https://voitures.sts.local/fiche/201']);
changed();assert.equal(body.children.length,1);
const actual={rows:[row(th('#Asg'),th('Voiture'),th('Durée')),row(td('11'),td('001'),td('4:10')),row(td('12'),td('201'),td('5:12')),row(td('13'),td('335'),td('2:15'))]};
tables.push(actual);changed();assert.equal(body.children.length,0);
assert.equal(actual.rows[1].cells[1].firstChild.href,'https://voitures.sts.local/fiche/1');
assert.equal(actual.rows[1].cells[1].firstChild.textContent,'001');
assert.equal(actual.rows[2].cells[1].firstChild.href,'https://voitures.sts.local/fiche/201');
assert.equal(actual.rows[3].cells[1].firstChild.tagName,undefined);
assert.equal(tables[0].rows[1].cells[0].firstChild.tagName,undefined);
actual.rows=[row(th('#Asg'),th('Voiture')),row(td('5'),td('256'))];changed();
assert.equal(actual.rows[1].cells[1].firstChild.href,'https://voitures.sts.local/fiche/256');
tables.pop();changed();assert.equal(body.children.length,1);
vm.runInNewContext(script,ctx);assert.equal(body.children.length,1);
const index=JSON.parse(script.split('const cars = ',1+1)[1].split(';\n  const mark',1)[0]);
assert.equal(Object.keys(index).length,238);
for(const id of Object.keys(index))assert.equal(fs.readFileSync(path.join(__dirname,'../app/src/main/assets/cars',id+'.pdf')).subarray(0,4).toString(),'%PDF');
console.log('PASS : mode de test, liens semaine/fin de semaine, actualisation, numéro inconnu, autres tableaux préservés, 238 PDF.');
