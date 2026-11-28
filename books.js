// قائمة الكتب المشتركة. الكتاب بيظهر "متوفر" لو ملف books/<slug>.pdf موجود.
window.BOOKS = [
  {slug:"farm", name:"حيوانات المزرعة"},
  {slug:"sea", name:"تحت البحر"},
  {slug:"dino", name:"عالم الديناصورات"},
  {slug:"cars", name:"عربيات ومركبات"},
  {slug:"space", name:"رحلة إلى الفضاء"},
  {slug:"fruits", name:"فواكه وخضار"},
  {slug:"insects", name:"حشرات الحديقة"},
  {slug:"letters", name:"حروف الهجاء"},
  {slug:"tasis-letters", name:"تأسيس الحروف"},
  {slug:"tasis-numbers", name:"تأسيس الأرقام"},
  {slug:"tasis-lines", name:"تأسيس الخطوط"},
  {slug:"tasis-shapes", name:"تأسيس الأشكال"},
  {slug:"tasis-colors", name:"تأسيس الألوان"},
  {slug:"tasis-opposites", name:"تأسيس الأضداد"},
  {slug:"tasis-patterns", name:"كتاب الأنماط"},
  {slug:"tasis-words", name:"كلماتي الأولى"}
];
window.checkAvailable = async function(){
  await Promise.all(window.BOOKS.map(async b => {
    try { const r = await fetch("books/" + b.slug + ".pdf", {method:"HEAD", cache:"no-store"}); b.ok = r.ok; }
    catch(e){ b.ok = false; }
  }));
  return window.BOOKS.filter(b => b.ok);
};
