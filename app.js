import { wedding } from './wedding-config.js';
import { countdownTo, koreaDateParts, calendarCells } from './date-utils.js';
import { startAlbum } from './album.js';
import { album } from './album-config.js';
import { startParticipation } from './participation.js';
import { startScrollMotion } from './scroll-motion.js';

const $ = selector => document.querySelector(selector);
const fill = (selector, value) => document.querySelectorAll(selector).forEach(node => { node.textContent=value; });
const date = new Date(wedding.date);
const { year, month, day } = koreaDateParts(date);
const numericDate = `${year}. ${String(month).padStart(2,'0')}. ${String(day).padStart(2,'0')}`;
const timeLabel = new Intl.DateTimeFormat('ko-KR', { timeZone:'Asia/Seoul',hour:'numeric',minute:'2-digit',hour12:true }).format(date);
const dateLabel = `${new Intl.DateTimeFormat('ko-KR', { timeZone:'Asia/Seoul',year:'numeric',month:'long',day:'numeric',weekday:'long' }).format(date)} ${timeLabel}`;
fill('[data-groom]',wedding.groom||'신랑');
fill('[data-bride]',wedding.bride||'신부');
fill('[data-numeric-date]',numericDate);
fill('[data-cover-date]', numericDate.replaceAll(' ', ''));
const weekday = new Intl.DateTimeFormat('en-US', { timeZone:'Asia/Seoul', weekday:'short' }).format(date);
fill('[data-weekday]', '(' + weekday + ')');
fill('[data-day]',dateLabel.slice(0, -timeLabel.length).trim());
fill('[data-time-label]',timeLabel);
document.querySelector('time').dateTime=wedding.date;
document.title=`${wedding.groom||'신랑'} ♥ ${wedding.bride||'신부'} · ${numericDate}`;
document.querySelector('meta[property="og:title"]').content=`${wedding.groom||'신랑'} ♥ ${wedding.bride||'신부'} · 결혼합니다`;
document.querySelector('meta[property="og:description"]').content=`${dateLabel} · ${wedding.venue||'저희 결혼식에 초대합니다.'}`;
if(wedding.venue) {
  fill('[data-venue-short]',[wedding.venue,wedding.hall].filter(Boolean).join(' · '));
  $('#venue-name').textContent=wedding.venue;
  $('#venue-address').textContent=wedding.address||'자세한 주소는 곧 안내드릴게요.';
}
if(wedding.hall) {$('#venue-hall').hidden=false;$('#venue-hall').textContent=wedding.hall;}
if(wedding.transport) {$('#venue-transport').hidden=false;$('#venue-transport').textContent=wedding.transport;}
if(wedding.address) {
  $('#venue-address').textContent=wedding.address;
  $('#location-actions').hidden=false;
}
if(wedding.mapUrl||wedding.address) {
  const mapUrl=wedding.mapUrl||`https://map.naver.com/p/search/${encodeURIComponent(`${wedding.venue} ${wedding.address}`.trim())}`;
  try {
    const url=new URL(mapUrl);
    if(['https:','http:'].includes(url.protocol)) {$('#map-link').href=url.href;$('#location-actions').hidden=false;}
    else $('#map-link').hidden=true;
  } catch {$('#map-link').hidden=true;}
}
$('#copy-address').hidden=!wedding.address;
const placeQuery = encodeURIComponent(`${wedding.venue} ${wedding.address}`.trim());
$('#venue-map').src = `https://www.google.com/maps?q=${placeQuery}&output=embed&hl=ko&z=16`;
$('#kakao-map-link').href = `https://map.kakao.com/link/search/${placeQuery}`;
for (const item of wedding.travelGuide || []) {
  const article = document.createElement('article');
  const title = document.createElement('h3'); title.textContent = item.title;
  article.append(title);
  for (const line of item.lines) { const p = document.createElement('p'); p.textContent = line; article.append(p); }
  $('#travel-guide').append(article);
}

$('#calendar-month').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',month:'long'}).format(date);
$('#calendar-year').textContent=String(year);
$('.calendar').setAttribute('aria-label',`${year}년 ${month}월 예식일 달력`);
const cells=calendarCells(year,month);
for(let i=0;i<cells.length;i+=7) {
  const row=document.createElement('tr');
  cells.slice(i,i+7).forEach(value=>{
    const cell=document.createElement('td');
    if(value!==null) {
      const label=document.createElement('span');label.textContent=value;label.style.setProperty('--date',value);cell.append(label);
      if(value===day) {cell.className='wedding-date';cell.setAttribute('aria-label',`${month}월 ${day}일 결혼식`);}
    }
    row.append(cell);
  });
  $('#calendar-body').append(row);
}

function updateCountdown() {
  const left=countdownTo(wedding.date);
  ['days','hours','minutes','seconds'].forEach(key=>{$(`#${key}`).textContent=String(left[key]).padStart(2,'0');});
  if(left.arrived) {
    $('#countdown-caption').textContent='우리, 드디어 부부가 되었어요';
    $('.countdown-note').textContent='함께해 주시는 모든 마음에 감사드립니다 ♥';
  }
}
updateCountdown();
setInterval(()=>{if(!document.hidden) updateCountdown();},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateCountdown();});

let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);$('#toast').textContent=message;$('#toast').hidden=false;
  toastTimer=setTimeout(()=>{$('#toast').hidden=true;},3200);
}
async function copyText(text,success) {
  try {await navigator.clipboard.writeText(text);toast(success);}
  catch {$('#share-url').value=text;$('#share-dialog').showModal();$('#share-url').focus();$('#share-url').select();}
}
const calendarStamp = value => new Date(value).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const googleCalendar = new URL('https://calendar.google.com/calendar/render');
googleCalendar.search = new URLSearchParams({
  action: 'TEMPLATE', text: `${wedding.groom} ♥ ${wedding.bride} 결혼식`,
  dates: `${calendarStamp(date)}/${calendarStamp(date.getTime() + 3600000)}`,
  ctz: 'Asia/Seoul', location: [wedding.venue, wedding.hall, wedding.address].filter(Boolean).join(' '),
  details: '저희 결혼식에 초대합니다. https://generobam.github.io/marry/',
}).toString();
$('#calendar-google').href = googleCalendar.href;
$('#copy-address').addEventListener('click',()=>copyText(wedding.address,'예식장 주소를 복사했어요.'));
$('#share-invitation').addEventListener('click',async()=>{
  const url=new URL(location.href);url.hash='';
  if(navigator.share) {
    try {await navigator.share({title:document.title,text:`${dateLabel}, 저희 결혼식에 초대합니다.`,url:url.href});return;}
    catch(error) {if(error.name==='AbortError')return;}
  }
  await copyText(url.href,'청첩장 링크를 복사했어요.');
});
$('#share-dialog').addEventListener('click',event=>{if(event.target===$('#share-dialog'))$('#share-dialog').close();});
for (const [role, profile] of Object.entries(wedding.profiles)) {
  fill(`[data-english="${role}"]`, profile.english);
  fill(`[data-bio="${role}"]`, profile.bio);
}
startAlbum(album, wedding.profiles);
startParticipation(wedding);

const menu = $('#menu');
$('.menu-toggle').addEventListener('click', () => menu.showModal());
menu.addEventListener('click', event => {
  if (event.target === menu || event.target.closest('a')) menu.close();
});

// Keep navigation and all information available without animation.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arrive');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.display:not(#profiles-title), .eyebrow, .gratitude, .profile-copy, .profile-photos button').forEach(node => reveal.observe(node));
  // Uploaded photos and guest letters arrive after the page has loaded.
  const added = new MutationObserver(changes => {
    for (const change of changes) for (const node of change.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) reveal.observe(node);
  });
  for (const list of document.querySelectorAll('#album-grid, #guestbook-list')) {
    [...list.children].forEach(node => reveal.observe(node));
    added.observe(list, { childList: true });
  }
}
startScrollMotion();
