import {calculate} from './model.mjs';
const keys = ['team','baseline','draft','review','rework','rate','seat','usage','capture'];
const el = id => document.getElementById(id);
const money = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const num = new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
const put = (id, value) => { el(id).textContent = value; };
function render() {
  if (!el('inputs').checkValidity()) {
    el('output').hidden = true; el('error').hidden = false; return;
  }
  const input = Object.fromEntries(keys.map(key => [key, el(key).valueAsNumber]));
  const r = calculate(input);
  el('output').hidden = false; el('error').hidden = true;
  put('net', money.format(r.net)); put('annual', money.format(r.annual));
  put('roi', r.roi === null ? 'N/A' : num.format(r.roi) + '%');
  put('verdict', r.net > 0 ? 'Positive modeled value' : r.net < 0 ? 'Costs exceed modeled value' : 'At break-even');
  el('net').classList.toggle('negative', r.net < 0);
  put('gross', num.format(r.grossHours) + ' h');
  put('reviewH', num.format(r.reviewHours) + ' h');
  put('reworkH', num.format(r.reworkHours) + ' h');
  put('hours', num.format(r.netHours) + ' h');
  put('value', money.format(r.value)); put('cost', money.format(r.cost));
  put('breakEven', r.breakEvenGross === null ? 'Unreachable' : num.format(r.breakEvenGross) + ' h / week');
}
el('inputs').addEventListener('input', render);
el('inputs').addEventListener('submit', e => e.preventDefault());
el('reset').addEventListener('click', () => { el('inputs').reset(); render(); });
render();
