const MS=['বিবাহিত','অবিবাহিত','বিধবা','অন্যান্য'];
const YN=['হ্যাঁ','না'];
// [id, label, type, options/full]
const F1=[
 ['name','প্রশিক্ষণ গ্রহণকারীর নাম','text'],['dob','জন্ম তারিখ','date'],
 ['father','বাবার নাম','text'],['mother','মায়ের নাম','text'],
 ['marital','বৈবাহিক অবস্থা','select',MS],['husband','স্বামীর নাম (প্রযোজ্য ক্ষেত্রে)','text'],
 ['address','ঠিকানা','textarea'],['email','ইমেইল (যদি থাকে)','email'],
 ['mob','মোবাইল নং (নিজের)','tel'],['mob2','মোবাইল নং (মা/বাবা/স্বামী/ভাই/বোন)','tel']
];
const F2=[
 ['tname','প্রশিক্ষণের নাম','text'],['level','লেভেল','text'],['batch','ব্যাচ নং','text'],
 ['center','প্রশিক্ষণ কেন্দ্রের নাম','text'],['caddr','প্রশিক্ষণ কেন্দ্রের ঠিকানা','textarea'],
 ['tstart','প্রশিক্ষণ শুরুর তারিখ','date'],['tend','প্রশিক্ষণ শেষের তারিখ','date']
];
const FJ=[
 ['jorg','প্রতিষ্ঠানের নাম','text'],['jaddr','প্রতিষ্ঠানের ঠিকানা','textarea'],
 ['desig','পদবী','text'],['jdate','নিয়োগ তারিখ','date'],
 ['salary','মাসিক বেতন (টাকা)','text']
];
const FE=[
 ['eorg','প্রতিষ্ঠানের নাম','text'],['eaddr','প্রতিষ্ঠানের ঠিকানা','textarea'],
 ['btype','ব্যবসার ধরন','text'],['bdate','ব্যবসা শুরুর তারিখ','date'],
 ['lic','ব্যবসার ট্রেড লাইসেন্স আছে কিনা','select',YN],['licno','ট্রেড লাইসেন্স নং (থাকলে)','text'],
 ['income','ব্যবসা হতে প্রতি মাসে আনুমানিক আয় (টাকা)','text'],
 ['estaff','কাজে সহযোগিতা করার জন্য কর্মী আছে কিনা','select',YN],['estaffn','থাকলে কতজন','text']
];
const F4=[
 ['sname','প্রশিক্ষণ গ্রহণকারীর নাম (স্বাক্ষর অংশ)','text'],['smob','মোবাইল নং','tel'],['sdate','তারিখ','date'],
 ['fname','প্রশিক্ষণ প্রতিষ্ঠান প্রধান/ফোকাল ব্যক্তির নাম','text'],['fmob','ফোকাল ব্যক্তির মোবাইল নং','tel'],['fdate','ফোকাল ব্যক্তির তারিখ','date']
];
let mode='J';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function build(el,fields){
  el.innerHTML='';
  fields.forEach(([id,lb,t,o])=>{
    const d=document.createElement('div');
    if(t==='textarea')d.className='full';
    const l=document.createElement('label');l.htmlFor=id;l.textContent=lb;
    let i;
    if(t==='select'){
      i=document.createElement('select');
      [''].concat(o).forEach(v=>{const op=document.createElement('option');op.value=v;op.textContent=v||'— নির্বাচন করুন —';i.appendChild(op)});
    }else if(t==='textarea'){i=document.createElement('textarea');i.rows=2}
    else{i=document.createElement('input');i.type=t}
    i.id=id;
    // keep previously typed value
    if(saved[id]!==undefined)i.value=saved[id];
    i.addEventListener('input',()=>saved[id]=i.value);
    d.append(l,i);el.appendChild(d);
  });
}
const saved={};
function render3(){build($('g3'),mode==='J'?FJ:FE)}
build($('g1'),F1);build($('g2'),F2);build($('g4'),F4);render3();
$('bJ').onclick=()=>{mode='J';$('bJ').classList.add('on');$('bE').classList.remove('on');render3()};
$('bE').onclick=()=>{mode='E';$('bE').classList.add('on');$('bJ').classList.remove('on');render3()};

function fmt(id,t){
  let v=saved[id]||'';
  if(t==='date'&&v){const [y,m,d]=v.split('-');v=`${d}/${m}/${y}`}
  return v;
}

const NUM=['১','২','৩','৪','৫'];
const v=(id,t)=>{const x=fmt(id,t);return x?` <span class="v">${esc(x)}</span>`:''};
const c=(lb,id,t,span)=>`<td colspan="${span||2}">${lb}${id?v(id,t):''}</td>`;
function sheetHTML(){
  const J=mode==='J',E=!J;
  const jv=(id,t)=>J?v(id,t):'';
  const ev=(id,t)=>E?v(id,t):'';
  const yes=E&&saved.lic==='হ্যাঁ',no=E&&saved.lic==='না';
  const cbx=on=>`<span class="cb">${on?'✓':''}</span>`;
  const staff=E&&saved.estaff?` <span class="v">${esc(saved.estaff)}</span>`:'';
  const staffn=E&&saved.estaffn?` <span class="v">${esc(saved.estaffn)}</span>`:'';
  const ms=saved.marital?` <span class="v">${esc(saved.marital)}</span>`:'';
  return `<div class="ttl">চাকুরীজীবি / উদ্যোক্তার তথ্য</div>
  <table><tr><td class="h" colspan="4">১. ব্যক্তিগত তথ্য</td></tr>
   <tr>${c('প্রশিক্ষণ গ্রহণকারীর নাম:','name')}${c('জন্ম তারিখ:','dob','date')}</tr>
   <tr>${c('বাবার নাম:','father')}${c('মায়ের নাম:','mother')}</tr>
   <tr><td colspan="2">বৈবাহিক অবস্থা: বিবাহিত/অবিবাহিত/বিধবা/অন্যান্য${saved.marital?'<br>→'+ms:''}</td>${c('স্বামীর নাম (প্রযোজ্য ক্ষেত্রে):','husband')}</tr>
   <tr>${c('ঠিকানা:','address')}${c('ইমেইল (যদি থাকে):','email')}</tr>
   <tr>${c('মোবাইল নং (নিজের):','mob')}${c('মোবাইল নং (মা/বাবা/স্বামী/ভাই/বোন):','mob2')}</tr>
  </table>
  <table><tr><td class="h" colspan="4">২. প্রশিক্ষণ সংক্রান্ত তথ্য</td></tr>
   <tr>${c('প্রশিক্ষণের নাম:','tname')}${c('লেভেল:','level','text',1)}${c('ব্যাচ নং:','batch','text',1)}</tr>
   <tr>${c('প্রশিক্ষণ কেন্দ্রের নাম:','center','text',4)}</tr>
   <tr>${c('প্রশিক্ষণ কেন্দ্রের ঠিকানা:','caddr','text',4)}</tr>
   <tr>${c('প্রশিক্ষণ শুরুর তারিখ:','tstart','date')}${c('প্রশিক্ষণ শেষের তারিখ:','tend','date')}</tr>
  </table>
  <table style="table-layout:fixed"><colgroup><col style="width:40%"><col style="width:60%"></colgroup>
   <tr><td class="h" colspan="2">৩. চাকুরীজীবি / উদ্যোক্তার তথ্য (যার জন্য যেটা প্রযোজ্য)</td></tr>
   <tr><td class="sh">চাকুরীজীবি</td><td class="sh">উদ্যোক্তা</td></tr>
   <tr>${c('প্রতিষ্ঠানের নাম:'+jv('jorg'),'',' ',1)}${c('প্রতিষ্ঠানের নাম:'+ev('eorg'),'',' ',1)}</tr>
   <tr>${c('প্রতিষ্ঠানের ঠিকানা:'+jv('jaddr'),'',' ',1)}${c('প্রতিষ্ঠানের ঠিকানা:'+ev('eaddr'),'',' ',1)}</tr>
   <tr>${c('পদবী:'+jv('desig'),'',' ',1)}${c('ব্যবসার ধরণ:'+ev('btype'),'',' ',1)}</tr>
   <tr>${c('নিয়োগ তারিখ:'+jv('jdate','date'),'',' ',1)}${c('ব্যবসা শুরুর তারিখ:'+ev('bdate','date'),'',' ',1)}</tr>
   <tr>${c('নিয়োগ পত্র (সংযুক্ত করুন)','',' ',1)}<td>ব্যবসার ট্রেড লাইসেন্স আছে কিনা? ${cbx(yes)} হ্যাঁ &nbsp; ${cbx(no)} না<br>যদি থাকে, ট্রেড লাইসেন্স নং:${ev('licno')} (সংযুক্ত করুন)</td></tr>
   <tr>${c('মাসিক বেতন:'+jv('salary'),'',' ',1)}${c('ব্যবসা হতে প্রতি মাসে আনুমানিক আয়ের পরিমাণ:'+ev('income'),'',' ',1)}</tr>
   <tr><td></td><td>কাজে সহযোগিতা করার জন্য কর্মী আছে কিনা:${staff} থাকলে কতজন:${staffn}</td></tr>
  </table>
  <p class="d">আমি উপরোল্লিখিত সকল তথ্য স্বেচ্ছায় ও স্বজ্ঞানে লিপিবদ্ধ করেছি, যার সকল তথ্যই সত্য। আমি আমার চাকুরী / ব্যবসা উন্নয়নে সর্বদা সচেষ্ট থাকব এবং আমার চাকুরী / ব্যবসা উন্নয়নের তথ্য অ্যাসেট-বিডব্লিউসিসিআইকে নিয়মিতভাবে অবহিত করব।</p>
  <p class="d" style="margin-bottom:12px">আমি অ্যাসেট-বিডব্লিউসিসিআই প্রকল্প এবং সংশ্লিষ্ট প্রশিক্ষণ ইনস্টিটিউটের নিকট আমার দক্ষতা বৃদ্ধি ও ব্যবসা উন্নয়নে সহায়তা করার জন্য কৃতজ্ঞতা জানাচ্ছি।</p>
  <table class="sg" style="width:90%;margin:0 auto 16px"><colgroup><col style="width:50%"><col style="width:50%"></colgroup>
   <tr><td><b>প্রশিক্ষণ গ্রহণকারীর নাম:</b>${v('sname')||v('name')}</td><td><b>প্রশিক্ষণ প্রতিষ্ঠান প্রধান/ফোকাল ব্যক্তির নাম:</b>${v('fname')}</td></tr>
   <tr><td class="sig">স্বাক্ষর: ${saved.sigT?`<img src="${saved.sigT}">`:''}</td><td class="sig">স্বাক্ষর: ${saved.sigF?`<img src="${saved.sigF}">`:''}</td></tr>
   <tr><td>মোবাইল নং:${v('smob')}</td><td>মোবাইল নং:${v('fmob')}</td></tr>
   <tr><td>তারিখ:${v('sdate','date')}</td><td>তারিখ:${v('fdate','date')}</td></tr>
  </table>
  <div class="att"><b>সংযুক্তি:</b>
   <div><span>১.</span><span>চাকুরীর ক্ষেত্রে নিয়োগ পত্রের কপি;</span></div>
   <div><span>২.</span><span>ব্যবসার ট্রেড লাইসেন্স এর কপি;</span></div>
   <div><span>৩.</span><span>কর্মরত অবস্থার ছবি;</span></div>
   <div><span>৪.</span><span>ব্যবসা প্রতিষ্ঠানের সাইনবোর্ডের ছবি;</span></div>
   <div><span>৫.</span><span style="text-align:justify">ভিজিটিং কার্ড, ব্যবসা প্রতিষ্ঠানের প্যাডের পাতায় ব্যবসার বিবরণ এবং স্বাক্ষর সহ বিল/ভাউচার, রিসিট বইয়ের পাতা, লিফলেট/ব্রশিউর, ক্যাশবুক/লেজারবুকের ছবি, ব্যাংক চেকের কপি ইত্যাদি।</span></div>
  </div>`;
}

// signature upload
function sigInput(key,label){
  const w=document.createElement('div');w.className='full';
  const l=document.createElement('label');l.textContent=label;
  const box=document.createElement('div');box.className='sigbox';
  const f=document.createElement('input');f.type='file';f.accept='image/*';f.style.width='auto';
  const img=document.createElement('img');img.className='hide';
  const rm=document.createElement('button');rm.type='button';rm.textContent='মুছুন';rm.className='hide';
  f.onchange=()=>{const file=f.files[0];if(!file)return;
    const r=new FileReader();r.onload=()=>{saved[key]=r.result;img.src=r.result;img.classList.remove('hide');rm.classList.remove('hide')};r.readAsDataURL(file)};
  rm.onclick=()=>{delete saved[key];f.value='';img.classList.add('hide');rm.classList.add('hide')};
  box.append(f,img,rm);w.append(l,box);$('sigs').appendChild(w);
}
sigInput('sigT','প্রশিক্ষণ গ্রহণকারীর স্বাক্ষর (ছবি আপলোড)');
sigInput('sigF','প্রধান/ফোকাল ব্যক্তির স্বাক্ষর (ছবি আপলোড)');

$('dl').onclick=async()=>{
  const msg=$('msg'),btn=$('dl');
  msg.textContent='';
  if(!saved.name){msg.textContent='অনুগ্রহ করে অন্তত প্রশিক্ষণ গ্রহণকারীর নাম লিখুন।';return}
  btn.disabled=true;msg.textContent='PDF তৈরি হচ্ছে...';
  try{
    const sh=$('sheet');sh.innerHTML=sheetHTML();
    await document.fonts.load('14px "Noto Serif Bengali"');await document.fonts.load('bold 14px "Noto Serif Bengali"');await document.fonts.ready;
    const cv=await html2canvas(sh,{scale:4,backgroundColor:'#fff',useCORS:true});
    const {jsPDF}=window.jspdf;
    const pdf=new jsPDF({unit:'mm',format:'a4'});
    const pw=210,ph=297,m=8;
    const k=Math.min((pw-2*m)/cv.width,(ph-2*m)/cv.height);
    const w=cv.width*k,h=cv.height*k;
    pdf.addImage(cv.toDataURL('image/jpeg',.98),'JPEG',(pw-w)/2,m,w,h,undefined,'SLOW');
    const fn='tothyo-'+(saved.name||'form').replace(/[^\p{L}\p{N}]+/gu,'-')+'.pdf';
    pdf.save(fn);
    msg.textContent='PDF ডাউনলোড হয়েছে।';
  }catch(e){
    msg.textContent='PDF তৈরি করা যায়নি, আবার চেষ্টা করুন।';
  }finally{btn.disabled=false}
};
