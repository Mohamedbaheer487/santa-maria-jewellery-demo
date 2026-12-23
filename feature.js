/* Name in hieroglyphs: a jeweller's line sketch of a cartouche pendant with the guest's own name in the real one-sound signs. */
window.FEATURE = (() => {
 const G = { sh: '𓈙', ch: '𓍿', kh: '𓐍', th: '𓍿', ph: '𓆑', a: '𓄿', b: '𓃀', c: '𓎡', d: '𓂧', e: '𓇋', f: '𓆑', g: '𓎼', h: '𓉔', i: '𓇋', j: '𓆓', k: '𓎡', l: '𓃭', m: '𓅓', n: '𓈖', o: '𓅱', p: '𓊪', q: '𓈎', r: '𓂋', s: '𓋴', t: '𓏏', u: '𓅱', v: '𓆑', w: '𓅱', x: '𓎡𓋴', y: '𓇌', z: '𓋴',
  'ا': '𓄿', 'أ': '𓄿', 'إ': '𓇋', 'آ': '𓄿', 'ى': '𓄿', 'ة': '𓏏', 'ب': '𓃀', 'ت': '𓏏', 'ث': '𓍿', 'ج': '𓎼', 'ح': '𓎛', 'خ': '𓐍', 'د': '𓂧', 'ذ': '𓂧', 'ر': '𓂋', 'ز': '𓋴', 'س': '𓋴', 'ش': '𓈙', 'ص': '𓋴', 'ض': '𓂧', 'ط': '𓏏', 'ظ': '𓂧', 'ع': '𓂝', 'غ': '𓎼', 'ف': '𓆑', 'ق': '𓈎', 'ك': '𓎡', 'ل': '𓃭', 'م': '𓅓', 'ن': '𓈖', 'ه': '𓉔', 'و': '𓅱', 'ي': '𓇌' };
 const toG = s => { s = s.toLowerCase(); const o = []; for (let i = 0; i < s.length;) { const two = s.slice(i, i + 2); if (G[two]) { o.push([two, G[two]]); i += 2; } else { if (G[s[i]]) o.push([s[i], G[s[i]]]); i++; } } return o.slice(0, 9); };
 const MET = { s: ['Silver 925', 'فضة 925', '#6d747c'], g: ['Gold 18K', 'ذهب عيار 18', '#a87616'] };
 const ST = { none: ['No stone', 'بدون حجر', ''], lapis: ['Lapis', 'لازورد', '#1f3f94'], turq: ['Turquoise', 'فيروز', '#3aa8a2'], carn: ['Carnelian', 'عقيق أحمر', '#b2432a'] };
 const svg = (L, st) => {
  const n = Math.max(3, L.length), h = 74 + n * 50, c = MET[st.metal][2], sc = ST[st.stone][2];
  return `<svg viewBox="0 0 240 ${h + 104}" role="img" aria-label="pendant sketch"><g fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"><path d="M18 4C60 60 96 60 116 40M222 4C180 60 144 60 124 40" stroke-dasharray="1 7" stroke-width="4.5"/><circle cx="120" cy="38" r="11"/><rect x="66" y="52" width="108" height="${h}" rx="54"/><rect x="75" y="61" width="90" height="${h - 18}" rx="45" stroke-width="1.4"/><path d="M58 ${h + 60}h124M58 ${h + 68}h124"/></g>
  ${sc ? `<circle cx="120" cy="${h + 84}" r="11" fill="${sc}"/><circle cx="120" cy="${h + 84}" r="13.5" fill="none" stroke="${c}" stroke-width="2"/>` : ''}
  ${L.map((g, i) => `<text class="hg" x="120" y="${112 + i * 50}" text-anchor="middle" font-size="42" fill="${c}">${g[1]}</text>`).join('')}</svg>`;
 };
 return KIT.feat({
  st: { metal: 's', stone: 'lapis', name: 'Maria' },
  head: [['Your name, 3,000 years ago', 'اسمك قبل 3000 عام'], ['Write your name. <em>Wear it home.</em>', 'اكتب اسمك <em>وارتدِه.</em>'], ['Type a name in English or Arabic. You get the sketch our bench works from, letter by letter.', 'اكتب الاسم بالعربية أو الإنجليزية، وسترى الرسم الذي يعمل عليه الصائغ حرفًا بحرف.']],
  html: k => `<div class="k-g sm-g"><div class="sm-paper"><div id="smS"></div><ul id="smK"></ul><p class="sm-n">${k.tx(['Bench sketch. We confirm the spelling with you before making it.', 'رسم مبدئي. نؤكد الحروف معك قبل التصنيع.'])}</p></div>
   <div class="k-card"><label><span>${k.tx(['Name', 'الاسم'])}</span><input id="smI" maxlength="14" value="${k.ctx.esc(k.st.name)}"></label>${k.lab(['Metal', 'المعدن'])}${k.thumbs('metal', [['s', MET.s, 'g3.jpg'], ['g', MET.g, 'g8.jpg']], 'sm-m')}${k.lab(['Stone', 'الحجر'])}${k.seg('stone', Object.entries(ST).map(([a, b]) => [a, b]))}${k.form({ day: ['Flying home on', 'تاريخ السفر'], def: 3, btn: ['Reserve this pendant', 'احجز هذه القلادة'] })}</div></div>`,
  draw: k => { const L = toG(k.st.name); k.$('#smS').innerHTML = svg(L, k.st); k.$('#smK').innerHTML = L.map(g => `<li><b class="hg">${g[1]}</b><span>${g[0]}</span></li>`).join(''); },
  bind: k => { k.$('#smI').oninput = e => { k.st.name = e.target.value; k.draw(); }; },
  rec: k => ({ services: ['name'], metal: k.st.metal, engrave: k.st.name.toUpperCase(), stone: k.st.stone === 'none' ? '' : ST[k.st.stone][0], fly: k.$('#kD').value }),
  msg: k => k.tx([`Name pendant: ${k.st.name}, ${MET[k.st.metal][0]}, ${ST[k.st.stone][0]}. Flying home:`, `قلادة باسم: ${k.st.name}، ${MET[k.st.metal][1]}، ${ST[k.st.stone][1]}. تاريخ السفر:`])
 });
})();
