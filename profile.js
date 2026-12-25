const lang=new URLSearchParams(location.search).get('lang')==='ja'?'ja':'en';
document.documentElement.lang=lang;
document.getElementById('en').hidden=lang!=='en';
document.getElementById('ja').hidden=lang!=='ja';
document.getElementById('lang-'+lang).setAttribute('aria-current','page');
document.getElementById('print').addEventListener('click',()=>window.print());
