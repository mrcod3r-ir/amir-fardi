/**
 * Inline theme script — runs synchronously before paint to avoid a flash.
 * Decides dark/light from: stored choice -> OS prefers-color-scheme OR local hour
 * (night = 19:00–06:00 at the viewer's location). Mirrors the toggle in ThemeToggle.
 */
const SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){var h=new Date().getHours();var night=h<6||h>=19;var pd=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;t=(pd||night)?'dark':'light';}if(t==='dark'){document.documentElement.classList.add('dark');}var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute('content',t==='dark'?'#0a0d12':'#f1ead7');}}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
