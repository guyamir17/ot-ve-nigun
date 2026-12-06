// ===== קטלוג המוצרים =====
// כדי להוסיף מוצר לחנות: מוסיפים כאן רשומה אחת (ועמוד מוצר, אם יש).
// מוצר בלי תמונה לא יוצג באתר (hidden: true מסתיר מוצר גם כשיש לו תמונה).
// featured: true – מוצג גם ב"הנבחרים" בדף הבית.
const PRODUCTS = [
  {
    name: 'לקול שירייך',
    cat: 'שבת חתן',
    sub: 'זמירון לשבת חתן',
    img: 'assets/lekol-single.jpg',
    href: 'product.html',
    price: 'החל מ־[מחיר] ₪',
    featured: true,
  },
  {
    name: 'סט שבת לקול שירייך',
    cat: 'סטים',
    sub: 'תשעה פריטים תואמים לזמירון',
    img: 'assets/set.jpg',
    href: 'set.html',
    price: 'החל מ־[מחיר] ₪',
    featured: true,
  },
  {
    name: 'על הניסים',
    cat: 'ימי הולדת',
    sub: 'זמירון מחווה ליום הולדת, עם עמודי תמונות',
    img: 'assets/hanisim-single.jpg',
    href: 'al-hanisim.html',
    price: 'החל מ־[מחיר] ₪',
    featured: true,
  },
  // מוצרים שממתינים לתמונה (לא מוצגים עד שיתווסף img):
  { name: 'זמירון לשבת בר מצווה', cat: 'בר מצווה', sub: 'עם הפרשה ודבר תורה', img: '', href: 'contact.html', price: 'החל מ־[מחיר] ₪' },
  { name: 'ברכון לשבת חתן', cat: 'שבת חתן', sub: 'ברכת המזון ושבע ברכות', img: '', href: 'contact.html', price: 'החל מ־[מחיר] ₪' },
  { name: 'סט שבת לבר מצווה', cat: 'סטים', sub: 'זמירון, לוח זמנים ושלט כניסה', img: '', href: 'contact.html', price: 'החל מ־[מחיר] ₪' },
  { name: 'זמירון משפחתי לשבת', cat: 'לבית', sub: 'לשולחן השבת של הבית', img: '', href: 'contact.html', price: 'החל מ־[מחיר] ₪' },
  { name: 'שובר מתנה', cat: 'מתנות', sub: 'למימוש בכל זמירון או סט', img: '', href: 'contact.html', price: '[סכומים]' },
];
