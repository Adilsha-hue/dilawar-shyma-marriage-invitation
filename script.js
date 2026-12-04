const experience = document.getElementById('experience');
const scene = document.getElementById('scene');
const cover = document.getElementById('front-cover');
const card = document.getElementById('invitation');
const actions = document.getElementById('actions');

const calendar = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Dilawar and Shaima//Marriage Invitation//EN',
  'BEGIN:VEVENT',
  'UID:dilawar-shaima-20270110@invitation.local',
  `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
  'DTSTART:20270110T103000Z',
  'SUMMARY:Dilawar & Shaima - Wedding Reception',
  'LOCATION:Zerai Resort\\, Elettil Vattoli\\, Thamarassery',
  'DESCRIPTION:Wedding reception from 4pm onwards.',
  'END:VEVENT',
  'END:VCALENDAR'
].join('\r\n');
document.getElementById('calendar-link').href = URL.createObjectURL(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }));

cover.addEventListener('click', () => {
  // Animate the real invitation upward while its single front cover slides away.
  scene.classList.add('is-opening');
  cover.disabled = true;
  document.getElementById('open-hint').style.opacity = '0';

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    document.body.classList.add('is-open');
    experience.classList.add('is-open');
    card.removeAttribute('inert');
    actions.hidden = false;
    document.getElementById('readable-details').hidden = false;
    card.setAttribute('tabindex', '-1');
    window.scrollTo({ top: 0, behavior: 'auto' });
    card.focus({ preventScroll: true });
  };

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finish();
  } else {
    cover.addEventListener('transitionend', (event) => {
      if (event.propertyName === 'transform') finish();
    });
    // Still reveal the card if a browser suppresses a transition event.
    window.setTimeout(finish, 1400);
  }
}, { once: true });
