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

document.addEventListener('DOMContentLoaded', () => {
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
        const f = b.dataset.value;
        document.querySelectorAll('[data-cat]').forEach((c) => { c.hidden = f !== 'הכל' && c.dataset.cat !== f; });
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
