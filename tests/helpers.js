window.w = ms => new Promise(r => setTimeout(r, ms));
window.set = (id, v) => { const n = document.getElementById(id); n.value = v; n.dispatchEvent(new Event('input', { bubbles: true })); };
window.sub = () => document.getElementById('aForm').requestSubmit();
window.sh = () => document.querySelector('.sheet').innerText.replace(/\n+/g, ' | ');
window.until = async (f, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { try { const v = f(); if (v) return v; } catch (e) {} await w(60); } return 'TIMEOUT'; };
window.pl = async list => { for (const [i, v] of list) { const p = document.querySelector(`.sl.open[data-o="${i}"]`); p.dispatchEvent(new MouseEvent('click', { bubbles: true })); await w(40); if (v === null) document.getElementById('dNo').click(); else { const n = document.getElementById('ansIn'); n.value = v; n.dispatchEvent(new Event('input')); document.getElementById('tin').requestSubmit(); } await w(40); } };
window.join = async (mail, pw, name) => { document.getElementById('bProf').click(); await until(() => document.getElementById('aOpen')); document.getElementById('aOpen').click(); await w(100); const neu = !!document.getElementById('aNm'); if (neu !== !!name) { document.getElementById('aMode').click(); await w(60); } if (name) set('aNm', name); set('aMl', mail); set('aPw', pw); sub(); await w(300); };
window.toastT = () => document.querySelector('.toast')?.textContent;
window.day = () => __c11.D().days[__c11.today()];
