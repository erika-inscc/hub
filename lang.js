// 言語の切り替え。スマホの言語 → 日本語 / 繁體中文 / English / 한국어（ほかの言語は英語）。ボタンで選んだ言語を次も使う
(()=>{
const NAME={ja:'日本語',zh:'繁體中文',en:'EN',ko:'한국어'}, K=Object.keys(NAME), TAG={ja:'ja',zh:'zh-Hant-TW',en:'en',ko:'ko'};
const GUIDE={ja:'guide/',zh:'tw/',en:'en/',ko:'ko/'}, me=document.currentScript.dataset, up=me.up??'../', fixed=me.page;
const pick=s=>{s=(s||'').toLowerCase();return K.find(k=>s===k||s.startsWith(k+'-')||s.startsWith(k+'_'))};
let want=pick(new URLSearchParams(location.search).get('lang'));
try{if(want)localStorage.setItem('lang',want);else want=pick(localStorage.getItem('lang'))}catch{}
if(!want)want=(navigator.languages?.length?[...navigator.languages]:[navigator.language]).map(pick).find(Boolean)||'en';
if(fixed==='ja'&&want!=='ja')location.replace(up+GUIDE[want]+location.hash);
const L=window.LANG=fixed||want, I=K.indexOf(L);
document.documentElement.lang=TAG[L];
window.T=(...a)=>a[I];
window.tr=s=>L==='ja'?s:(window.TR?.[s]?.[I-1]||s);
window.lineURL=t=>'https://line.me/R/oaMessage/%40298kqlaa/?'+encodeURIComponent(t);
const WD=T([...'日月火水木金土'],[...'日一二三四五六'],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],[...'일월화수목금토']), MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
window.WD=WD;
const D=s=>new Date(s+'T00:00:00Z');
window.md=s=>{const d=D(s),m=d.getUTCMonth(),n=d.getUTCDate(),w=WD[d.getUTCDay()];return L==='en'?`${w}, ${MO[m]} ${n}`:`${m+1}/${n}(${w})`};
window.mdh=s=>md(s).replace(/(\(.\))/,'<small>$1</small>');
window.mdl=s=>{const d=D(s),m=d.getUTCMonth()+1,n=d.getUTCDate(),w=WD[d.getUTCDay()];return T(`${m}月${n}日（${w}）`,`${m}月${n}日（${w}）`,md(s),`${m}월 ${n}일(${w})`)};
window.ym=(y,m)=>T(`${y}年${m}月`,`${y}年${m}月`,`${MO[m-1]} ${y}`,`${y}년 ${m}월`);
window.mon=m=>T(`${m}月`,`${m}月`,MO[m-1],`${m}월`);
document.head.insertAdjacentHTML('beforeend',`<style>
html[lang=en] body{font-family:"Zen Maru Gothic",system-ui,sans-serif}html[lang=ko] body{font-family:"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif}html[lang^=zh] body{font-family:"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif}
html[lang=ko] body *{word-break:keep-all;overflow-wrap:anywhere}html[lang^=zh] body *,html[lang=en] body *{word-break:normal;overflow-wrap:break-word}html body nav strong{word-break:keep-all}
#lb{background:#ffcfde;padding:6px 12px 0}#lb div{max-width:1100px;margin:auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap}
#lb a,#lb button{all:unset;box-sizing:border-box;min-height:44px;display:grid;place-items:center;padding:0 8px;font-size:14px;font-weight:700;color:#b03a68;cursor:pointer;white-space:nowrap}
#lb span{display:flex;margin-left:auto}#lb button{min-width:38px;padding:0 7px;font-size:13px}#lb button[aria-pressed=true]{color:#5a2038;text-decoration:underline 2px #b03a68;text-underline-offset:5px}
#lb a:focus-visible,#lb button:focus-visible{outline:3px solid #b03a68;outline-offset:-3px;border-radius:10px}
.kr{background:#fff;color:#5a2f40;border-radius:14px;padding:10px 14px;margin-top:14px;font-size:14px;line-height:1.5;font-weight:700}
</style>`);
// 上の帯（トップへ戻る・言語）。home=true ならトップのリンクなし
window.langBar=home=>{
  document.currentScript.insertAdjacentHTML('beforebegin',`<div id="lb"><div>${home?'':`<a href="${up}">‹ ${T('ご案内トップ','首頁','Home','처음으로')}</a>`}<span role="group" aria-label="Language">${K.map(k=>`<button lang="${TAG[k]}" data-l="${k}" aria-pressed="${k===L}">${NAME[k]}</button>`).join('')}</span></div></div>`);
  document.getElementById('lb').onclick=e=>{
    const k=e.target.closest('button')?.dataset.l; if(!k||k===L)return;
    try{localStorage.setItem('lang',k)}catch{}
    if(fixed)location.href=up+GUIDE[k];
    else{const u=new URL(location.href);u.searchParams.set('lang',k);location.replace(u)}
  };
};
// 韓国語の画面だけに出す、入場できる方の案内
window.krNote=()=>L==='ko'?'<p class="kr">카지노는 외국인 전용입니다. 대한민국 국적자는 입장할 수 없습니다.</p>':'';
// data-t="繁體|English|한국어" の文字を入れ替える
window.langSwap=()=>{
  if(L!=='ja')document.querySelectorAll('[data-t]').forEach(e=>{e.innerHTML=e.dataset.t.split('|')[I-1]});
  document.querySelectorAll('a[data-guide]').forEach(a=>{a.href=up+GUIDE[L]});
};
})();
