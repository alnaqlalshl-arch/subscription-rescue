(function(){
'use strict';
var T={
ar:{title:'\u0645\u0646\u0642\u0630 \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a',intro:'\u0633\u062c\u0651\u0644 \u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a\u0643 \u0648\u062a\u062c\u0627\u0631\u0628\u0643 \u0627\u0644\u0645\u062c\u0627\u0646\u064a\u0629\u060c \u0648\u0634\u0648\u0641 \u0643\u0645 \u062a\u062f\u0641\u0639 \u0628\u0627\u0644\u0633\u0646\u0629 \u0648\u0645\u062a\u0649 \u064a\u062c\u064a \u0627\u0644\u062e\u0635\u0645 \u0627\u0644\u0642\u0627\u062f\u0645.',total:'\u062a\u062f\u0641\u0639 \u0628\u0627\u0644\u0633\u0646\u0629',none:'\u0645\u0627 \u0633\u062c\u0644\u062a \u0634\u064a \u0628\u0639\u062f',soon:'\u0642\u0631\u064a\u0628\u0627\u064b (\u062e\u0644\u0627\u0644 \u0661\u0664 \u064a\u0648\u0645)',all:'\u0643\u0644 \u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a\u0643',allShort:'\u0627\u0644\u0628\u0627\u0642\u064a',
paste:'\u0627\u0644\u0635\u0642 \u0631\u0633\u0627\u0644\u0629 \u0627\u0644\u0628\u0646\u0643 \u0623\u0648 \u0627\u0644\u0625\u064a\u0635\u0627\u0644',hint:'Netflix 39.99 SAR 2026-12-20',read:'\u0627\u0642\u0631\u0623 \u0627\u0644\u0631\u0633\u0627\u0644\u0629',readNote:'\u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u062a\u062a\u0645 \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643 \u0648\u0644\u0627 \u064a\u064f\u062d\u0641\u0638 \u0627\u0644\u0646\u0635 \u0627\u0644\u0645\u0644\u0635\u0648\u0642. \u0644\u0627 \u062a\u0644\u0635\u0642 \u0631\u0645\u0648\u0632 \u0627\u0644\u062a\u062d\u0642\u0642 (OTP) \u0648\u0644\u0627 \u0623\u0631\u0642\u0627\u0645 \u0627\u0644\u0628\u0637\u0627\u0642\u0629 \u0623\u0648 \u0627\u0644\u062d\u0633\u0627\u0628 \u0627\u0644\u0643\u0627\u0645\u0644\u0629. \u0631\u0627\u062c\u0639 \u0627\u0644\u0646\u062a\u064a\u062c\u0629 \u0642\u0628\u0644 \u0627\u0644\u062d\u0641\u0638.',bkWarn:'\u0645\u0644\u0641 \u0627\u0644\u0646\u0633\u062e\u0629 \u0627\u0644\u0627\u062d\u062a\u064a\u0627\u0637\u064a\u0629 \u064a\u062d\u062a\u0648\u064a \u0639\u0644\u0649 \u0623\u0633\u0645\u0627\u0621 \u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a\u0643 \u0648\u0645\u0628\u0627\u0644\u063a\u0647\u0627. \u062a\u0639\u0627\u0645\u0644 \u0645\u0639\u0647 \u0643\u0645\u0644\u0641 \u062d\u0633\u0627\u0633 \u0648\u0644\u0627 \u062a\u0631\u0633\u0644\u0647 \u0644\u0623\u062d\u062f.',
form:'\u0623\u0636\u0641 \u0623\u0648 \u0639\u062f\u0651\u0644 \u0627\u0634\u062a\u0631\u0627\u0643',name:'\u0627\u0644\u0627\u0633\u0645',amount:'\u0627\u0644\u0645\u0628\u0644\u063a',cur:'\u0627\u0644\u0639\u0645\u0644\u0629',cycle:'\u0643\u0644',next:'\u062a\u0627\u0631\u064a\u062e \u0627\u0644\u062e\u0635\u0645 \u0627\u0644\u0642\u0627\u062f\u0645 (YYYY-MM-DD)',week:'\u0623\u0633\u0628\u0648\u0639',month:'\u0634\u0647\u0631',year:'\u0633\u0646\u0629',trial:'\u062a\u062c\u0631\u0628\u0629 \u0645\u062c\u0627\u0646\u064a\u0629',yes:'\u0646\u0639\u0645',no:'\u0644\u0627',via:'\u064a\u064f\u062f\u0641\u0639 \u0639\u0646 \u0637\u0631\u064a\u0642',apple:'\u0622\u0628\u0644',google:'\u0642\u0648\u0642\u0644 \u0628\u0644\u0627\u064a',site:'\u0645\u0648\u0642\u0639 \u0627\u0644\u062e\u062f\u0645\u0629',
save:'\u0627\u062d\u0641\u0638',update:'\u062d\u062f\u0651\u062b',clear:'\u0627\u0645\u0633\u062d \u0627\u0644\u0646\u0645\u0648\u0630\u062c',del:'\u0627\u062d\u0630\u0641',delSure:'\u062a\u0623\u0643\u064a\u062f \u0627\u0644\u062d\u0630\u0641',edit:'\u0639\u062f\u0651\u0644',guide:'\u0643\u064a\u0641 \u0623\u0644\u063a\u064a',
trialBadge:'\u062a\u062c\u0631\u0628\u0629: \u064a\u062a\u062d\u0648\u0644 \u0644\u0645\u062f\u0641\u0648\u0639',per:{week:'\u0623\u0633\u0628\u0648\u0639\u064a\u0627\u064b',month:'\u0634\u0647\u0631\u064a\u0627\u064b',year:'\u0633\u0646\u0648\u064a\u0627\u064b'},
g:{apple:'\u0639\u0644\u0649 \u0627\u0644\u0622\u064a\u0641\u0648\u0646: \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a\u060c \u0627\u0633\u0645\u0643\u060c \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a\u060c \u0627\u062e\u062a\u0631 \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643\u060c \u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643.',google:'\u0641\u064a \u0642\u0648\u0642\u0644 \u0628\u0644\u0627\u064a: \u0627\u0644\u0635\u0648\u0631\u0629 \u0627\u0644\u0634\u062e\u0635\u064a\u0629\u060c \u0627\u0644\u0645\u062f\u0641\u0648\u0639\u0627\u062a \u0648\u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a\u060c \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643\u0627\u062a\u060c \u0627\u062e\u062a\u0631 \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643\u060c \u0625\u0644\u063a\u0627\u0621.',site:'\u0627\u062f\u062e\u0644 \u062d\u0633\u0627\u0628\u0643 \u0641\u064a \u0645\u0648\u0642\u0639 \u0627\u0644\u062e\u062f\u0645\u0629 \u0646\u0641\u0633\u0647\u060c \u0648\u0627\u0628\u062d\u062b \u0641\u064a \u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u062d\u0633\u0627\u0628 \u0639\u0646 \u0627\u0644\u0641\u0648\u062a\u0631\u0629 \u0623\u0648 \u0627\u0644\u0639\u0636\u0648\u064a\u0629\u060c \u062b\u0645 \u0625\u0644\u063a\u0627\u0621. \u0625\u0630\u0627 \u0627\u0644\u062f\u0641\u0639 \u0628\u0628\u0637\u0627\u0642\u0629\u060c \u062a\u0623\u0643\u062f \u0623\u0646 \u0627\u0644\u062e\u0635\u0645 \u0627\u0644\u0642\u0627\u062f\u0645 \u0648\u0642\u0641.'},
eName:'\u0627\u0643\u062a\u0628 \u0627\u0633\u0645 \u0627\u0644\u0627\u0634\u062a\u0631\u0627\u0643',eAmount:'\u0627\u0643\u062a\u0628 \u0645\u0628\u0644\u063a\u0627\u064b \u0635\u062d\u064a\u062d\u0627\u064b',eDate:'\u0627\u0643\u062a\u0628 \u062a\u0627\u0631\u064a\u062e\u0627\u064b \u0635\u062d\u064a\u062d\u0627\u064b \u0628\u0635\u064a\u063a\u0629 2026-12-20',parsed:'\u0642\u0631\u0623\u062a \u0645\u0646 \u0627\u0644\u0631\u0633\u0627\u0644\u0629. \u0631\u0627\u062c\u0639 \u0627\u0644\u062d\u0642\u0648\u0644 \u0648\u0639\u062f\u0651\u0644\u0647\u0627 \u0644\u0648 \u0644\u0632\u0645.',pfail:'\u0645\u0627 \u0642\u062f\u0631\u062a \u0623\u0642\u0631\u0623 \u0634\u064a \u0648\u0627\u0636\u062d. \u0639\u0628\u0651\u064a \u0627\u0644\u062d\u0642\u0648\u0644 \u064a\u062f\u0648\u064a\u0627\u064b.',
saved:'\u0645\u062d\u0641\u0648\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062c\u0647\u0627\u0632 \u0641\u0642\u0637. \u0645\u0627 \u064a\u064f\u0631\u0633\u0644 \u0644\u0623\u064a \u0645\u0643\u0627\u0646.',mix:'\u0627\u0644\u0645\u062c\u0645\u0648\u0639 \u0645\u0646\u0641\u0635\u0644 \u0644\u0643\u0644 \u0639\u0645\u0644\u0629\u060c \u0628\u062f\u0648\u0646 \u062a\u062d\u0648\u064a\u0644.',limits:'\u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a \u062a\u0638\u0647\u0631 \u0647\u0646\u0627 \u0644\u0645\u0627 \u062a\u0641\u062a\u062d \u0627\u0644\u062a\u0637\u0628\u064a\u0642. \u0645\u0627 \u0641\u064a\u0647 \u0625\u0634\u0639\u0627\u0631\u0627\u062a \u062e\u0627\u0631\u062c\u064a\u0629.',
lang:'English',n:function(c){return c+' \u0627\u0634\u062a\u0631\u0627\u0643'},trials:'\u062a\u062c\u0627\u0631\u0628 \u0645\u062c\u0627\u0646\u064a\u0629 \u0646\u0634\u0637\u0629',editing:function(n){return '\u062a\u0639\u062f\u0651\u0644: '+n},
days:function(d){return d<0?'\u0641\u0627\u062a '+(-d)+' \u064a\u0648\u0645':d===0?'\u0627\u0644\u064a\u0648\u0645':d===1?'\u0628\u0643\u0631\u0629':'\u0628\u0639\u062f '+d+' \u064a\u0648\u0645'},
backup:'\u0646\u0633\u062e\u0629 \u0627\u062d\u062a\u064a\u0627\u0637\u064a\u0629',export:'\u0635\u062f\u0651\u0631 \u0646\u0633\u062e\u0629',import:'\u0627\u0633\u062a\u0648\u0631\u062f \u0646\u0633\u062e\u0629',imported:'\u062a\u0645 \u0627\u0644\u0627\u0633\u062a\u064a\u0631\u0627\u062f',ibad:'\u0627\u0644\u0645\u0644\u0641 \u063a\u064a\u0631 \u0635\u0627\u0644\u062d',install:'\u062b\u0628\u0651\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642',good:'\u0644\u0644\u0639\u0644\u0645',offline:'\u064a\u0634\u062a\u063a\u0644 \u0628\u062f\u0648\u0646 \u0646\u062a \u0628\u0639\u062f \u0623\u0648\u0644 \u0641\u062a\u062d.',
storeFail:'\u062a\u0639\u0630\u0631 \u0627\u0644\u062d\u0641\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062c\u0647\u0627\u0632 (\u0627\u0644\u062a\u062e\u0632\u064a\u0646 \u0645\u0639\u0637\u0651\u0644). \u0645\u0627 \u0631\u0627\u062d \u062a\u0628\u0642\u0649 \u0628\u064a\u0627\u0646\u0627\u062a\u0643.'},
en:{title:'Subscription Rescue',intro:'Track your subscriptions and free trials, see what you pay per year and when the next charge lands.',total:'You pay per year',none:'Nothing added yet',soon:'Coming up (next 14 days)',all:'All your subscriptions',allShort:'The rest',
paste:'Paste a bank SMS or receipt',hint:'Netflix 39.99 SAR 2026-12-20',read:'Read it',readNote:'Reading happens on your device and the pasted text is not saved. Do not paste OTP codes or full card or account numbers. Check the result before saving.',bkWarn:'The backup file lists your subscription names and amounts. Treat it as sensitive and do not share it.',
form:'Add or edit a subscription',name:'Name',amount:'Amount',cur:'Currency',cycle:'Every',next:'Next charge date (YYYY-MM-DD)',week:'week',month:'month',year:'year',trial:'Free trial',yes:'Yes',no:'No',via:'Billed through',apple:'Apple',google:'Google Play',site:'The service itself',
save:'Save',update:'Update',clear:'Clear form',del:'Delete',delSure:'Confirm delete',edit:'Edit',guide:'How to cancel',
trialBadge:'Trial: turns into a paid plan',per:{week:'weekly',month:'monthly',year:'yearly'},
g:{apple:'On iPhone: Settings, your name, Subscriptions, pick the subscription, Cancel Subscription.',google:'In Google Play: profile picture, Payments and subscriptions, Subscriptions, pick it, Cancel.',site:"Sign in on the service's own site, find billing or membership in account settings, then cancel. If you pay by card, check that the next charge stopped."},
eName:'Enter a name',eAmount:'Enter a valid amount',eDate:'Enter a valid date like 2026-12-20',parsed:'Read from the text. Check the fields and fix anything off.',pfail:'Could not read anything clear. Fill the fields by hand.',
saved:'Saved on this device only. Nothing is sent anywhere.',mix:'Totals are per currency, no conversion.',limits:'Alerts show here when you open the app. There are no outside notifications.',
lang:'\u0627\u0644\u0639\u0631\u0628\u064a\u0629',n:function(c){return c+' subscription'+(c===1?'':'s')},trials:'Active free trials',editing:function(n){return 'Editing: '+n},
days:function(d){return d<0?(-d)+' days ago':d===0?'today':d===1?'tomorrow':'in '+d+' days'},
backup:'Backup',export:'Export backup',import:'Import backup',imported:'Imported',ibad:'Invalid file',install:'Install app',good:'Good to know',offline:'Works offline after the first open.',
storeFail:'Could not save on this device (storage is blocked). Your data will not be kept.'}};
var KNOWN=['Netflix','Spotify','YouTube Premium','YouTube','Apple Music','iCloud','Apple TV','Apple','Google One','Google','Shahid','OSN','Amazon Prime','Prime Video','Disney','Adobe','Microsoft','ChatGPT','OpenAI','Canva','Anghami','Noon','Notion','Dropbox','LinkedIn','Snapchat','Telegram','Starzplay','Hulu','HBO'];
var CUR=[[/SAR|SR|\u0631\.?\s?\u0633|\u0631\u064a\u0627\u0644/i,'SAR'],[/USD|\$/i,'USD'],[/EUR|\u20ac/i,'EUR'],[/GBP|\u00a3/i,'GBP'],[/AED|\u062f\.?\s?\u0625|\u062f\u0631\u0647\u0645/i,'AED'],[/EGP|\u062c\.?\s?\u0645|\u062c\u0646\u064a\u0647/i,'EGP']];
var MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
var KEY='subrescue.v1',LKEY='subrescue.lang';
var store={ok:true};
function load(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){store.ok=false;return d}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){store.ok=false;return false}}
var subs=load(KEY,[]);if(!Array.isArray(subs))subs=[];
var lang=load(LKEY,null)||((navigator.language||'').toLowerCase().indexOf('ar')===0?'ar':'en');if(lang!=='ar'&&lang!=='en')lang='ar';
var S={form:blank(),editing:null,paste:'',msg:'',err:'',confirmDel:null,openGuide:null,note:''};
var deferred=null;
function blank(){return{name:'',amount:'',cur:'SAR',cycle:'month',next:'',trial:false,via:'site'}}
function pad(n){return(n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function parseIso(s){var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s).trim());if(!m)return null;var d=new Date(+m[1],+m[2]-1,+m[3]);return d.getMonth()===+m[2]-1&&d.getDate()===+m[3]?d:null}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function addMonths(d,m){var t=new Date(d.getFullYear(),d.getMonth()+m,1);var last=new Date(t.getFullYear(),t.getMonth()+1,0).getDate();return new Date(t.getFullYear(),t.getMonth(),Math.min(d.getDate(),last))}
function step(a,c,k){return c==='week'?new Date(a.getFullYear(),a.getMonth(),a.getDate()+7*k):addMonths(a,(c==='month'?1:12)*k)}
function nextCharge(s){var a=parseIso(s.next)||today(),t=today(),k=0,d=a;while(d<t&&k<5000){k++;d=step(a,s.cycle,k)}return d}
function daysTo(d){return Math.round((d.getTime()-today().getTime())/86400000)}
function yearly(s){return s.amount*(s.cycle==='week'?52:s.cycle==='month'?12:1)}
function fmt(n){return(Math.round(n*100)/100).toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2})}
function west(s){return s.replace(/[\u0660-\u0669]/g,function(c){return String('\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(c))}).replace(/\u066b/g,'.').replace(/\u066c/g,',')}
function parseText(raw){
var text=west(raw),out={};
var low=text.toLowerCase();for(var i=0;i<KNOWN.length;i++){if(low.indexOf(KNOWN[i].toLowerCase())>-1){out.name=KNOWN[i];break}}
var cs='(SAR|SR|USD|EUR|GBP|AED|EGP|\u0631\\.?\\s?\u0633|\u0631\u064a\u0627\u0644|\u062f\u0631\u0647\u0645|\u062c\u0646\u064a\u0647|\\$|\u20ac|\u00a3)';
var num='(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:\\.\\d{1,2})?)';
var rest=text;
var d1=/(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/.exec(rest);
var d2=/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/.exec(rest);
var mo=MONTHS.join('|');
var d3=new RegExp('(\\d{1,2})\\s+('+mo+')[a-z]*\\.?,?\\s+(\\d{4})','i').exec(rest);
var d4=new RegExp('('+mo+')[a-z]*\\.?\\s+(\\d{1,2}),?\\s+(\\d{4})','i').exec(rest);
var dm=d1||d2||d3||d4;
if(d1)out.next=d1[1]+'-'+pad(+d1[2])+'-'+pad(+d1[3]);
else if(d2)out.next=d2[3]+'-'+pad(+d2[2])+'-'+pad(+d2[1]);
else if(d3)out.next=d3[3]+'-'+pad(MONTHS.indexOf(d3[2].toLowerCase())+1)+'-'+pad(+d3[1]);
else if(d4)out.next=d4[3]+'-'+pad(MONTHS.indexOf(d4[1].toLowerCase())+1)+'-'+pad(+d4[2]);
if(dm)rest=rest.replace(dm[0],' ');
var m1=new RegExp(cs+'\\s*'+num,'i').exec(rest),m2=new RegExp(num+'\\s*'+cs,'i').exec(rest);
var pick=m1&&m2?(m1.index<=m2.index?'a':'b'):m1?'a':m2?'b':'';
var hit=pick==='a'?{c:m1[1],n:m1[2]}:pick==='b'?{c:m2[2],n:m2[1]}:null;
if(hit){out.amount=hit.n.replace(/,/g,'');for(var j=0;j<CUR.length;j++){if(CUR[j][0].test(hit.c)){out.cur=CUR[j][1];break}}}
if(/year|annual|\u0633\u0646\u0648\u064a|\u0633\u0646\u0629/i.test(text))out.cycle='year';else if(/week|\u0623\u0633\u0628\u0648\u0639|\u0627\u0633\u0628\u0648\u0639/i.test(text))out.cycle='week';else if(/month|\u0634\u0647\u0631/i.test(text))out.cycle='month';
if(/trial|\u062a\u062c\u0631\u0628\u0629/i.test(text))out.trial=true;
return out}
function el(tag,attrs,kids){var e=document.createElement(tag);if(attrs)for(var k in attrs){var v=attrs[k];if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}
(kids||[]).forEach(function(c){if(c)e.appendChild(typeof c==='string'?document.createTextNode(c):c)});return e}
function persist(){var ok=put(KEY,subs);if(!ok)S.err=T[lang].storeFail;return ok}
function field(label,key,opts){opts=opts||{};var id='f-'+key;var inp=el('input',{id:id,type:'text',value:S.form[key],autocomplete:'off',inputmode:opts.mode||'text',oninput:function(e){S.form[key]=e.target.value}});inp.value=S.form[key];return[el('label',{for:id,text:label}),inp]}
function choice(label,key,options,conv){var g=el('div',{class:'row',role:'group','aria-label':label});options.forEach(function(o){var cur=conv?conv(S.form[key]):S.form[key];g.appendChild(el('button',{type:'button',class:cur===o[0]?'sel':'','aria-pressed':cur===o[0]?'true':'false',text:o[1],onclick:function(){S.form[key]=conv?o[0]==='y':o[0];render(true)}}))});return[el('label',{text:label}),g]}
function card(r,t){var s=r.s,urgent=r.left<=3;var c=el('div',{class:'card'});
c.appendChild(el('div',{class:'head'},[el('span',{text:s.name}),el('bdi',{text:fmt(s.amount)+' '+s.cur})]));
c.appendChild(el('div',{class:'meta'},[el('span',{text:t.per[s.cycle]}),el('span',{class:urgent?'urgent':'',text:t.days(r.left)+' \u00b7 '+iso(r.d)})]));
if(s.trial)c.appendChild(el('span',{class:'badge',text:t.trialBadge}));
c.appendChild(el('div',{class:'row',style:'margin-top:10px'},[
el('button',{type:'button',text:t.guide,onclick:function(){S.openGuide=S.openGuide===s.id?null:s.id;render(true)}}),
el('button',{type:'button',text:t.edit,onclick:function(){S.editing=s.id;S.form={name:s.name,amount:String(s.amount),cur:s.cur,cycle:s.cycle,next:s.next,trial:s.trial,via:s.via};S.err='';S.msg=t.editing(s.name);render(true);var f=document.getElementById('form');if(f)f.scrollIntoView({behavior:'smooth',block:'start'})}}),
el('button',{type:'button',class:'ghost',text:S.confirmDel===s.id?t.delSure:t.del,onclick:function(){if(S.confirmDel!==s.id){S.confirmDel=s.id;render(true);return}subs=subs.filter(function(x){return x.id!==s.id});S.confirmDel=null;S.err='';persist();render(true)}})]));
if(S.openGuide===s.id)c.appendChild(el('div',{class:'guide',text:t.g[s.via]}));
return c}
var focusId=null;
function render(keep){
var t=T[lang],app=document.getElementById('app');
var ae=document.activeElement,aid=ae&&ae.id,pos=ae&&ae.selectionStart,sy=window.scrollY;
document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.title=t.title+' | '+T[lang==='ar'?'en':'ar'].title;
var rows=subs.map(function(s){var d=nextCharge(s);return{s:s,d:d,left:daysTo(d)}}).sort(function(a,b){return a.left-b.left});
var soon=rows.filter(function(r){return r.left<=14}),later=rows.filter(function(r){return r.left>14});
var totals={};subs.forEach(function(s){totals[s.cur]=(totals[s.cur]||0)+yearly(s)});
var trials=subs.filter(function(s){return s.trial}).length;
var root=document.createDocumentFragment();
root.appendChild(el('div',{class:'top'},[el('div',null,[el('h1',{text:t.title}),el('p',{class:'sub',text:t.intro})]),
el('div',{class:'row'},[el('button',{id:'install',type:'button',text:t.install,style:deferred?'display:inline-block':'display:none',onclick:function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;render(true)})}}),
el('button',{type:'button',class:'ghost',text:t.lang,onclick:function(){lang=lang==='ar'?'en':'ar';put(LKEY,lang);S.err='';S.msg='';render()}})])]));
root.appendChild(el('h2',{text:t.total}));
if(!subs.length)root.appendChild(el('p',{text:t.none}));
else{var tb=el('div');Object.keys(totals).forEach(function(c){tb.appendChild(el('div',{class:'total'},[el('bdi',{text:fmt(totals[c])}),' ',el('small',{text:c})]))});root.appendChild(tb);
root.appendChild(el('p',{class:'sub',text:t.all+': '+t.n(subs.length)+' \u00b7 '+t.trials+': '+trials}));
if(Object.keys(totals).length>1)root.appendChild(el('p',{class:'sub',text:t.mix}))}
if(soon.length){root.appendChild(el('h2',{text:t.soon}));soon.forEach(function(r){root.appendChild(card(r,t))})}
if(later.length){root.appendChild(el('h2',{text:soon.length?t.allShort:t.all}));later.forEach(function(r){root.appendChild(card(r,t))})}
root.appendChild(el('h2',{text:t.paste}));
var ta=el('textarea',{id:'paste',rows:'3',placeholder:t.hint,'aria-label':t.paste,oninput:function(e){S.paste=e.target.value}});ta.value=S.paste;root.appendChild(ta);
root.appendChild(el('button',{type:'button',style:'margin-top:8px',text:t.read,onclick:function(){var p=parseText(S.paste);if(!Object.keys(p).length){S.msg=t.pfail;render(true);return}
['name','amount','cur','next','cycle'].forEach(function(k){if(p[k]!=null)S.form[k]=p[k]});if(p.trial)S.form.trial=true;S.paste='';S.msg=t.parsed;S.err='';render(true)}}));
root.appendChild(el('p',{class:'sub',style:'font-size:13px',text:t.readNote}));
var f=el('div',{id:'form'});
f.appendChild(el('h2',{text:t.form}));
if(S.msg)f.appendChild(el('p',{class:'status',role:'status',text:S.msg}));
field(t.name,'name').forEach(function(x){f.appendChild(x)});
var two=el('div',{class:'two'});var a=field(t.amount,'amount',{mode:'decimal'}),b=field(t.cur,'cur');var c1=el('div'),c2=el('div');a.forEach(function(x){c1.appendChild(x)});b.forEach(function(x){c2.appendChild(x)});two.appendChild(c1);two.appendChild(c2);f.appendChild(two);
choice(t.cycle,'cycle',[['week',t.week],['month',t.month],['year',t.year]]).forEach(function(x){f.appendChild(x)});
field(t.next,'next').forEach(function(x){f.appendChild(x)});
choice(t.trial,'trial',[['n',t.no],['y',t.yes]],function(v){return v?'y':'n'}).forEach(function(x){f.appendChild(x)});
choice(t.via,'via',[['site',t.site],['apple',t.apple],['google',t.google]]).forEach(function(x){f.appendChild(x)});
if(S.err)f.appendChild(el('p',{class:'err',role:'alert',text:S.err}));
f.appendChild(el('div',{class:'row',style:'margin-top:16px'},[el('button',{type:'button',class:'primary',text:S.editing?t.update:t.save,onclick:save}),el('button',{type:'button',class:'ghost',text:t.clear,onclick:function(){S.form=blank();S.editing=null;S.err='';S.msg='';render(true)}})]));
root.appendChild(f);
root.appendChild(el('h2',{text:t.backup}));root.appendChild(el('p',{class:'sub',style:'font-size:13px',text:t.bkWarn}));
var fi=el('input',{type:'file',accept:'application/json,.json',id:'imp',style:'display:none',onchange:function(e){var file=e.target.files[0];if(!file)return;var fr=new FileReader();fr.onload=function(){try{var arr=JSON.parse(fr.result);if(!Array.isArray(arr))throw 0;var ok=arr.filter(function(x){return x&&typeof x.name==='string'&&x.amount>0&&parseIso(x.next)&&['week','month','year'].indexOf(x.cycle)>-1}).map(function(x){return{id:'s'+Date.now()+Math.random().toString(36).slice(2,6),name:String(x.name).slice(0,80),amount:+x.amount,cur:String(x.cur||'SAR').toUpperCase().slice(0,6),cycle:x.cycle,next:x.next,trial:!!x.trial,via:['apple','google','site'].indexOf(x.via)>-1?x.via:'site'}});if(!ok.length&&arr.length)throw 0;subs=subs.concat(ok);persist();S.msg=t.imported+': '+ok.length;S.err=''}catch(er){S.err=t.ibad}render(true)};fr.readAsText(file)}});
root.appendChild(el('div',{class:'row'},[el('button',{type:'button',text:t.export,onclick:function(){var blob=new Blob([JSON.stringify(subs,null,2)],{type:'application/json'});var u=URL.createObjectURL(blob);var a=el('a',{href:u,download:'subscriptions-'+iso(today())+'.json'});document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},1000)}}),el('button',{type:'button',text:t.import,onclick:function(){document.getElementById('imp').click()}}),fi]));
root.appendChild(el('div',{class:'note'},[el('strong',{text:t.good+': '}),t.limits+' '+t.offline+' '+(store.ok?t.saved:t.storeFail)]));
app.replaceChildren(root);
if(keep){window.scrollTo(0,sy);if(aid){var n=document.getElementById(aid);if(n){n.focus();try{if(pos!=null)n.setSelectionRange(pos,pos)}catch(e){}}}}}
function save(){var t=T[lang],F=S.form,amount=parseFloat(west(String(F.amount)));
if(!F.name.trim()){S.err=t.eName;render(true);return}
if(!(amount>0)||!isFinite(amount)){S.err=t.eAmount;render(true);return}
var d=parseIso(west(F.next));if(!d){S.err=t.eDate;render(true);return}
var rec={id:S.editing||'s'+Date.now(),name:F.name.trim().slice(0,80),amount:amount,cur:(F.cur.trim().toUpperCase()||'SAR').slice(0,6),cycle:F.cycle,next:iso(d),trial:!!F.trial,via:F.via};
subs=S.editing?subs.map(function(x){return x.id===S.editing?rec:x}):subs.concat([rec]);
S.err='';S.msg='';S.form=blank();S.editing=null;S.paste='';persist();render(true)}
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;render(true)});
window.addEventListener('appinstalled',function(){deferred=null;render(true)});
document.addEventListener('visibilitychange',function(){if(!document.hidden)render(true)});
if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})})}
render();
})();
