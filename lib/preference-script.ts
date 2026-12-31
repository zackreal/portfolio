/** Dijalankan sebelum halaman digambar supaya tema dan bahasa tersimpan langsung berlaku. */
export const PREFERENCE_SCRIPT = `(function(){var h=document.documentElement,t,l;try{t=localStorage.getItem("theme");l=localStorage.getItem("lang")}catch(e){}if(t!=="dark"&&t!=="light")t="dark";h.dataset.theme=t;if(l==="en")h.lang="en"})()`;
