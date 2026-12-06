// ===== פרטי העסק: לעדכן כאן בלבד =====
const BUSINESS = {
  whatsapp: '972525360106',        // מספר בפורמט בינלאומי בלי + ובלי מקפים, למשל 972501234567
  bit: '052-536-0106',  // המספר שיוצג ללקוחות לתשלום בביט, למשל 050-123-4567
};
// =====================================

function waLink(text) {
  const base = BUSINESS.whatsapp ? `https://wa.me/${BUSINESS.whatsapp}` : 'https://wa.me/';
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function productCard(p) {
  return `<a class="card" href="${esc(p.href)}" data-cat="${esc(p.cat)}"><span class="frame"><img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></span>`
    + `<div class="label">${esc(p.cat)}</div><h3>${esc(p.name)}</h3><div class="sub">${esc(p.sub)}</div><div class="price">${esc(p.price)}</div></a>`;
}

function renderProducts() {
  if (typeof PRODUCTS === 'undefined') return;
  const visible = PRODUCTS.filter((p) => p.img && !p.hidden);
  document.querySelectorAll('[data-products]').forEach((grid) => {
    const list = grid.dataset.products === 'featured' ? visible.filter((p) => p.featured) : visible;
    grid.innerHTML = list.map(productCard).join('');
  });
  // filter pills: only categories that have visible products
  const pills = document.querySelector('[data-pills="filter"]');
  if (pills) {
    const cats = ['הכל', ...new Set(visible.map((p) => p.cat))];
    const want = new URLSearchParams(location.search).get('cat');
    const start = cats.includes(want) ? want : 'הכל';
    pills.innerHTML = cats.map((c) => `<button type="button" class="pill" data-value="${esc(c)}" aria-pressed="${c === start}">${esc(c)}</button>`).join('');
    applyFilter(start);
  }
}

function applyFilter(f) {
  document.querySelectorAll('[data-products] [data-cat]').forEach((c) => { c.hidden = f !== 'הכל' && c.dataset.cat !== f; });
}

document.addEventListener('DOMContentLoaded', () => {
  renderProducts();

  // mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = menuBtn.getAttribute('aria-expanded') !== 'true';
      menuBtn.setAttribute('aria-expanded', String(open));
      document.querySelector('.site-header').classList.toggle('open', open);
    });
  }

  document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa || ''); });
  document.querySelectorAll('[data-bit]').forEach((el) => { el.textContent = BUSINESS.bit; });

  // quote carousel
  const q = document.querySelector('[data-quotes]');
  if (q) {
    const quotes = [
      ['מִזְמוֹר שִׁיר לְיוֹם הַשַּׁבָּת, טוֹב לְהֹדוֹת לַה׳ וּלְזַמֵּר לְשִׁמְךָ עֶלְיוֹן', 'תהלים צב'],
      ['וְקָרָאתָ לַשַּׁבָּת עֹנֶג, לִקְדוֹשׁ ה׳ מְכֻבָּד', 'ישעיהו נח'],
      ['מֵעֵין עוֹלָם הַבָּא יוֹם שַׁבָּת מְנוּחָה', 'מתוך הזמר "מה ידידות"'],
      ['אֲנִי כִנּוֹר לְשִׁירָיִךְ', 'רבי יהודה הלוי · ציון הלא תשאלי'],
    ];
    let i = 0;
    const text = q.querySelector('p'), src = q.querySelector('.src');
    const show = () => { text.textContent = `״${quotes[i][0]}״`; src.textContent = quotes[i][1]; };
    q.querySelector('[data-next]').addEventListener('click', () => { i = (i + 1) % quotes.length; show(); });
    q.querySelector('[data-prev]').addEventListener('click', () => { i = (i + quotes.length - 1) % quotes.length; show(); });
    show();
  }

  // pill groups (shop filter, product options)
  document.querySelectorAll('[data-pills]').forEach((group) => {
    group.addEventListener('click', (e) => {
      const b = e.target.closest('.pill'); if (!b) return;
      group.querySelectorAll('.pill').forEach((p) => p.setAttribute('aria-pressed', p === b ? 'true' : 'false'));
      if (group.dataset.pills === 'filter') {
        applyFilter(b.dataset.value);
        const u = new URL(location.href);
        if (b.dataset.value === 'הכל') u.searchParams.delete('cat'); else u.searchParams.set('cat', b.dataset.value);
        history.replaceState(null, '', u);
      }
    });
  });

  // product gallery
  const main = document.querySelector('[data-main-img]');
  if (main) {
    document.querySelector('.thumbs').addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      main.src = b.dataset.src; main.alt = b.getAttribute('aria-label');
      document.querySelectorAll('.thumbs button').forEach((t) => t.setAttribute('aria-pressed', t === b ? 'true' : 'false'));
    });
  }

  // order forms -> WhatsApp message
  document.querySelectorAll('form[data-order]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const lines = [form.dataset.order];
      document.querySelectorAll('[data-pills="option"]').forEach((g) => {
        const on = g.querySelector('.pill[aria-pressed="true"]');
        if (on) lines.push(`${g.dataset.name}: ${on.dataset.value}`);
      });
      form.querySelectorAll('input, select, textarea').forEach((f) => {
        if (f.type === 'checkbox') { if (f.checked) lines.push(f.dataset.label); return; }
        if (f.value.trim()) lines.push(`${f.dataset.label}: ${f.value.trim()}`);
      });
      window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    });
  });
});
