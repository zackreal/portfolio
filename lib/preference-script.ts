/** Dijalankan sebelum halaman digambar supaya tema dan bahasa tersimpan langsung berlaku. */
export const PREFERENCE_SCRIPT = `(function(){var h=document.documentElement,t,l;try{t=localStorage.getItem("theme");l=localStorage.getItem("lang")}catch(e){}h.dataset.theme=t==="dark"?"dark":"light";if(l==="id")h.lang="id"})()`;
