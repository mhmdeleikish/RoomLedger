
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const dateAfter=n=>{const d=new Date();d.setDate(d.getDate()+n);return dateKey(d)};
const days=s=>Math.round((Date.parse(s)-Date.parse(dateAfter(0)))/86400000);
const action=(name,i,label)=>'<button class="secondary" data-act="'+name+'" data-i="'+i+'">'+label+'</button>';
const banner=(name,value)=>'<div class="banner">'+name+'<strong>'+value+'</strong></div>';
const item=(text,tools='')=>'<div class="row item">'+text+tools+'</div>';
const say=s=>$('msg').textContent=s;
const show=s=>$('view').innerHTML=s;
const key=document.title.split(' ')[0]+':v1';
let data;
function save(){
  try{localStorage.setItem(key,JSON.stringify(data))}
  catch{$('warning').textContent='التخزين غير متاح. التغييرات مؤقتة.'}
  render();
}
function start(){
  try{data=JSON.parse(localStorage.getItem(key))}catch{$('warning').textContent='تعذر قراءة التخزين المحلي.'}
  data??=example();
  $('demo').onclick=()=>{if(confirm('استبدال البيانات الحالية بالمثال؟')){data=example();say('');save()}};
  $('clear').onclick=()=>{if(confirm('حذف بيانات هذه الأداة من هذا المتصفح؟')){data=empty();say('');save()}};
  $('print').onclick=()=>window.print();
  $('view').onclick=e=>{const b=e.target.closest('[data-act]');if(b){say('');handle(b.dataset.act,Number(b.dataset.i))}};
  const form=$('form');
  if(form)form.onsubmit=e=>{e.preventDefault();say('');add()};
  render();
}

const empty=()=>[];
const example=()=>[['نور','إيجار',210000],['سليم','كهرباء',34500],['ريم','مياه',12000],['سليم','إنترنت',19500]];
const money=f=>(f/1000).toFixed(3);
function add(){
  const p=$('person').value.trim();
  if(!p)return say('أدخل الاسم.');
  data.push([p,$('what').value.trim()||'دفعة',Math.round(+$('amount').value*1000)]);
  $('form').reset();save();
}
function settle(entries){
  const paid=new Map();let total=0;
  for(const [p,,v] of entries){paid.set(p,(paid.get(p)||0)+v);total+=v}
  const n=paid.size,base=n?Math.floor(total/n):0,owing=[],credit=[],transfers=[];
  let index=0;
  for(const [p,v] of paid){
    const diff=v-base-(index++<total%n?1:0);
    if(diff)(diff>0?credit:owing).push([p,Math.abs(diff)]);
  }
  while(owing.length&&credit.length){
    const a=owing[0],b=credit[0],v=Math.min(a[1],b[1]);
    transfers.push([a[0],b[0],v]);a[1]-=v;b[1]-=v;
    if(!a[1])owing.shift();if(!b[1])credit.shift();
  }
  return {total,n,base,transfers};
}
function render(){
  const {n,total,base,transfers}=settle(data);
  show(banner('المجموع · '+n+' أشخاص',money(total)+' د.أ')+
    (n?'<small>حصة الفرد '+money(base)+(total%n?' أو '+money(base+1):'')+' د.أ</small>':'')+
    '<h2>التحويلات المقترحة</h2>'+
    (transfers.map(([a,b,v])=>item('<b>من '+esc(a)+' إلى '+esc(b)+'</b>',money(v)+' د.أ')).join('')||(n<2?'أضف شخصين على الأقل.':'الحساب متوازن.'))+
    '<h2 style="margin-top:18px">سجل الدفعات</h2>'+
    data.map(([p,w,v],i)=>item('<b>'+esc(p)+' · '+esc(w)+'</b><span>'+money(v)+'</span>',action('remove',i,'حذف'))).join(''));
}
function handle(a,i){data.splice(i,1);save()}

start();
