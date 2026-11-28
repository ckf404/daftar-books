// قائمة الكتب المشتركة. الكتاب بيظهر "متوفر" لو ملف books/<slug>.pdf موجود.
window.BOOKS = [
  {slug:"farm", name:"حيوانات المزرعة"},
  {slug:"sea", name:"تحت البحر"},
  {slug:"dino", name:"عالم الديناصورات"},
  {slug:"cars", name:"عربيات ومركبات"},
  {slug:"space", name:"رحلة إلى الفضاء"},
  {slug:"fruits", name:"فواكه وخضار"},
  {slug:"insects", name:"حشرات الحديقة"},
  {slug:"letters", name:"حروف الهجاء"}
];
window.checkAvailable = async function(){
  await Promise.all(window.BOOKS.map(async b => {
    try { const r = await fetch("books/" + b.slug + ".pdf", {method:"HEAD", cache:"no-store"}); b.ok = r.ok; }
    catch(e){ b.ok = false; }
  }));
  return window.BOOKS.filter(b => b.ok);
};
