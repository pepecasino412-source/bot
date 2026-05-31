/* =========================================
   TOOLBOX — app.js
   ========================================= */

/* ---- UNIT CONVERTER ---- */
const unitRates = {
  m:1, km:0.001, cm:100, mm:1000, mi:0.000621371,
  yd:1.09361, ft:3.28084, in:39.3701,
  kg:1, g:1000, lb:2.20462, oz:35.274,
};
function convertUnit() {
  const val = parseFloat(document.getElementById('unit-input').value) || 0;
  const from = document.getElementById('unit-from').value;
  const to   = document.getElementById('unit-to').value;
  const temps = ['c','f','k'];
  let result;
  if (temps.includes(from) || temps.includes(to)) {
    let celsius;
    if (from==='c') celsius = val;
    else if (from==='f') celsius = (val-32)*5/9;
    else celsius = val - 273.15;
    if (to==='c') result = celsius;
    else if (to==='f') result = celsius*9/5+32;
    else result = celsius + 273.15;
  } else if (unitRates[from] && unitRates[to]) {
    result = val / unitRates[from] * unitRates[to];
  } else {
    document.getElementById('unit-result').textContent = 'Incompatible units';
    return;
  }
  document.getElementById('unit-result').textContent =
    result.toFixed(6).replace(/\.?0+$/, '') + ' ' + to.toUpperCase();
}
document.getElementById('unit-input').addEventListener('input', convertUnit);
document.getElementById('unit-from').addEventListener('change', convertUnit);
document.getElementById('unit-to').addEventListener('change', convertUnit);
convertUnit();

/* ---- CURRENCY CONVERTER ---- */
const rates = {
  USD:1, EUR:0.92, GBP:0.78, JPY:149.5, CAD:1.36,
  AUD:1.53, CHF:0.89, CNY:7.24, MXN:17.1, BRL:4.97
};
function convertCurrency() {
  const amount = parseFloat(document.getElementById('curr-input').value) || 0;
  const from   = document.getElementById('curr-from').value;
  const to     = document.getElementById('curr-to').value;
  const result = (amount / rates[from] * rates[to]).toFixed(2);
  document.getElementById('curr-result').textContent = `${result} ${to}`;
}
document.getElementById('curr-input').addEventListener('input', convertCurrency);
document.getElementById('curr-from').addEventListener('change', convertCurrency);
document.getElementById('curr-to').addEventListener('change', convertCurrency);
convertCurrency();

/* ---- TEMPERATURE LIVE SYNC ---- */
const tempC = document.getElementById('temp-c');
const tempF = document.getElementById('temp-f');
const tempK = document.getElementById('temp-k');
tempC.addEventListener('input', () => {
  const c = parseFloat(tempC.value) || 0;
  tempF.value = +(c * 9/5 + 32).toFixed(4);
  tempK.value = +(c + 273.15).toFixed(4);
});
tempF.addEventListener('input', () => {
  const f = parseFloat(tempF.value) || 0;
  const c = (f - 32) * 5/9;
  tempC.value = +c.toFixed(4);
  tempK.value = +(c + 273.15).toFixed(4);
});
tempK.addEventListener('input', () => {
  const k = parseFloat(tempK.value) || 0;
  const c = k - 273.15;
  tempC.value = +c.toFixed(4);
  tempF.value = +(c * 9/5 + 32).toFixed(4);
});

/* ---- PERCENTAGE CALCULATOR ---- */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

function calcPct() {
  const p   = parseFloat(document.getElementById('pct1-pct').value) || 0;
  const n   = parseFloat(document.getElementById('pct1-num').value) || 0;
  document.getElementById('pct1-result').textContent = `= ${(p/100*n).toFixed(4).replace(/\.?0+$/,'')}`;
}
function calcChange() {
  const from = parseFloat(document.getElementById('pct2-from').value) || 0;
  const to   = parseFloat(document.getElementById('pct2-to').value)   || 0;
  if (from === 0) { document.getElementById('pct2-result').textContent = '—'; return; }
  const change = ((to - from) / Math.abs(from) * 100).toFixed(2);
  document.getElementById('pct2-result').textContent = (change >= 0 ? '+' : '') + change + '%';
}
function calcXofY() {
  const x = parseFloat(document.getElementById('pct3-x').value) || 0;
  const y = parseFloat(document.getElementById('pct3-y').value) || 0;
  if (y === 0) { document.getElementById('pct3-result').textContent = '—'; return; }
  document.getElementById('pct3-result').textContent = `= ${(x/y*100).toFixed(2)}%`;
}

['pct1-pct','pct1-num'].forEach(id => document.getElementById(id).addEventListener('input', calcPct));
['pct2-from','pct2-to'].forEach(id => document.getElementById(id).addEventListener('input', calcChange));
['pct3-x','pct3-y'].forEach(id => document.getElementById(id).addEventListener('input', calcXofY));
calcPct(); calcChange(); calcXofY();

/* ---- BMI CALCULATOR ---- */
const bmiLabels = ['Underweight','Normal weight','Overweight','Obese'];
function calcBMI() {
  const w = parseFloat(document.getElementById('bmi-weight').value) || 0;
  const h = parseFloat(document.getElementById('bmi-height').value) || 1;
  const bmi = w / ((h/100) ** 2);
  let cat, pct;
  if (bmi < 18.5)      { cat = bmiLabels[0]; pct = Math.min(bmi/18.5*25, 24); }
  else if (bmi < 25)   { cat = bmiLabels[1]; pct = 25 + (bmi-18.5)/(25-18.5)*25; }
  else if (bmi < 30)   { cat = bmiLabels[2]; pct = 50 + (bmi-25)/5*25; }
  else                  { cat = bmiLabels[3]; pct = Math.min(75 + (bmi-30)/10*25, 97); }
  document.getElementById('bmi-result').textContent = `BMI: ${bmi.toFixed(1)} — ${cat}`;
  document.getElementById('bmi-needle').style.left = pct.toFixed(1) + '%';
}
document.getElementById('bmi-weight').addEventListener('input', calcBMI);
document.getElementById('bmi-height').addEventListener('input', calcBMI);
calcBMI();

/* ---- AGE CALCULATOR ---- */
function calcAge() {
  const dob = new Date(document.getElementById('age-dob').value);
  if (isNaN(dob)) return;
  const now = new Date();
  let years  = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days   = now.getDate() - dob.getDate();
  if (days < 0) { months--; days += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (months < 0) { years--; months += 12; }
  const next = new Date(now.getFullYear(), dob.getMonth(), dob.getDate());
  if (next < now) next.setFullYear(now.getFullYear() + 1);
  const daysToNext = Math.ceil((next - now) / 86400000);
  document.getElementById('age-result').textContent =
    `${years}y ${months}m ${days}d — next birthday in ${daysToNext} days`;
}
document.getElementById('age-dob').addEventListener('input', calcAge);
calcAge();

/* ---- WORD COUNTER ---- */
function countWords() {
  const text = document.getElementById('wc-text').value;
  const words     = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars     = text.length;
  const charsNS   = text.replace(/\s/g,'').length;
  const sentences = (text.match(/[.!?]+/g) || []).length || (text.trim() ? 1 : 0);
  const readMin   = Math.max(1, Math.ceil(words / 200));
  document.getElementById('wc-words').textContent     = words;
  document.getElementById('wc-chars').textContent     = chars;
  document.getElementById('wc-chars-ns').textContent  = charsNS;
  document.getElementById('wc-sentences').textContent = sentences;
  document.getElementById('wc-read').textContent      = readMin;
}
document.getElementById('wc-text').addEventListener('input', countWords);
countWords();

/* ---- CASE CONVERTER ---- */
function toTitleCase(str) {
  return str.replace(/\w\S*/g, t => t.charAt(0).toUpperCase() + t.slice(1).toLowerCase());
}
function toSentenceCase(str) {
  return str.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
}
function convertCase(type) {
  const input = document.getElementById('case-input').value;
  const out = {
    upper: () => input.toUpperCase(),
    lower: () => input.toLowerCase(),
    title: () => toTitleCase(input),
    sentence: () => toSentenceCase(input),
  }[type]();
  document.getElementById('case-output').value = out;
}

/* ---- COPY ---- */
function copyText(id) {
  const el = document.getElementById(id);
  navigator.clipboard.writeText(el.value).then(() => {
    const btn = el.nextElementSibling;
    const orig = btn.textContent;
    btn.textContent = 'Copied!';
    setTimeout(() => btn.textContent = orig, 1500);
  });
}
