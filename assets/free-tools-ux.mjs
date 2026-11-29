
const $=s=>document.querySelector(s);
const form=$('#review-form'),csv=$('#csv-workflow'),help=$('#ft-manual-help'),result=$('#review-result'),shared=$('#ft-results');
if(form&&csv&&help&&result&&shared){
 const demo=$('#fill-fictional-example'),clear=$('#clear-fictional-example'),edit=$('#ft-edit-example');
 const sample=()=>form.querySelector('legend')?.textContent==='Sample comparison 1';
 function mode(m,showResult=false){
  form.hidden=m!=='manual';help.hidden=m!=='manual';csv.hidden=m!=='csv';shared.hidden=!showResult;
  edit.hidden=m!=='demo';document.querySelectorAll('[data-ft-mode]').forEach(x=>x.removeAttribute('aria-current'));
  document.querySelector('[data-ft-mode="'+m+'"]')?.setAttribute('aria-current','true');
 }
 mode(location.hash==='#csv-workflow'?'csv':'manual');
 document.querySelectorAll('[data-ft-mode]').forEach(a=>a.addEventListener('click',()=>mode(a.dataset.ftMode,false)));
 demo.addEventListener('click',()=>{if(sample()&&!result.hidden){mode('demo',true);result.scrollIntoView({block:'start',behavior:'instant'})}});
 clear.addEventListener('click',()=>{mode('manual');form.scrollIntoView({block:'start',behavior:'instant'})});
 edit.addEventListener('click',()=>{mode('manual',true);form.scrollIntoView({block:'start',behavior:'instant'})});
 form.addEventListener('submit',()=>{shared.hidden=false;result.scrollIntoView({block:'start',behavior:'instant'})});
 $('#review-csv').addEventListener('click',()=>{shared.hidden=false;result.scrollIntoView({block:'start',behavior:'instant'})});
}
const f=$('#margin-form'),bars=$('#ft-bars');
if(f&&bars){
 const {marginImpact}=await import('./margin-calc.mjs?v=20261128-s56');
 function refresh(){
  const v=['price','cost','cut','units'].map(n=>{const x=f.querySelector('[name="'+n+'"]');return x.value.trim()===''?NaN:Number(x.value)});
  const r=marginImpact(...v);
  bars.hidden=!r||r.before<=0||r.after<0;
  if(!bars.hidden){const max=Math.max(r.before,r.after,1);$('#ft-before').max=max;$('#ft-before').value=r.before;$('#ft-after').max=max;$('#ft-after').value=r.after}
 }
 f.addEventListener('input',refresh);f.querySelector('button').addEventListener('click',()=>{refresh();if(matchMedia('(max-width:767px)').matches)document.querySelector('.ft-calc-result').scrollIntoView({block:'start',behavior:'instant'})});
 $('#ft-reset').addEventListener('click',()=>{for(const [k,v] of Object.entries({price:199,cost:130,cut:20,units:500}))f.querySelector('[name="'+k+'"]').value=v;f.dispatchEvent(new Event('input',{bubbles:true}))});
 refresh();
}