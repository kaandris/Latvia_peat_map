// Lightweight test of dashboard calculations and filter logic without external web services.
// Run from project root: node tools/test_dashboard.js
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const code=fs.readFileSync('map.js','utf8');
const data=JSON.parse(fs.readFileSync('municipality-data.geojson','utf8'));
const elements={};
function element(){return {textContent:'',style:{},value:'',checked:true,disabled:true,children:[],selectedOptions:[{textContent:'All Latvia'}],append(...x){this.children.push(...x)},replaceChildren(){this.children=[]},add(o){this.children.push(o)},addEventListener(){}}}
const inputs=['A only','Overlap','B only'].map(value=>Object.assign(element(),{value}));
const ctx={console,Intl,document:{getElementById(id){return elements[id] ||= element()},querySelectorAll(){return inputs},createElement:element},
categoryColors:{'A only':'#60A5FA','Overlap':'#22C55E','B only':'#FBBF24'},map:{closePopup(){},fitBounds(){}},
overlapLayer:{clearLayers(){this.features=[]},addData(f){this.features=f}},
L:{geoJSON(){return {getBounds(){return {isValid(){return true}}}}}},
homeBounds:null,fetch(){return new Promise(()=>{})},Option:function(text,value){this.textContent=text;this.value=value},data};
vm.createContext(ctx);
vm.runInContext(code.slice(code.indexOf('const categories ='),code.indexOf('// 6. Add a legend')),ctx);
vm.runInContext('dataset=data; municipalFilter.value="all"; renderDashboard(true)',ctx);
assert.equal(elements['total-peat'].textContent,'110,162.16');
assert.equal(elements['total-overlap'].textContent,'39,092.28');
assert.equal(elements['overlap-share'].textContent,'35.5%');
assert.equal(ctx.overlapLayer.features.length,1956);
vm.runInContext('municipalFilter.value="0030000"; renderDashboard(true)',ctx);
assert.equal(elements['total-peat'].textContent,'1,855.97');
assert(ctx.overlapLayer.features.every(f=>f.properties.municipality_id==='0030000'));
inputs[1].checked=false;
vm.runInContext('renderDashboard(false)',ctx);
assert(ctx.overlapLayer.features.every(f=>f.properties.category!=='Overlap'));
assert.equal(elements['total-peat'].textContent,'1,855.97');
inputs[1].checked=true;
vm.runInContext('municipalFilter.value="all"; renderDashboard(true)',ctx);
assert.equal(ctx.overlapLayer.features.length,1956);
assert.equal(elements.chart.children.length,3);
console.log('PASS: national totals, municipality selection, map category toggle, national reset, and chart rows.');
