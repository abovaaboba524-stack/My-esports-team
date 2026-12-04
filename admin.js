ck = () => { it.ok = false; r.remove(); };
      r.append(dt, tt, tx, del); nD.appendChild(r); nR.push(it);
    };
    SITE_DATA.news.forEach(addN); const anB = mkB('+ Добавить новость'); anB.onclick = () => addN(); bNews.append(nD, anB); w.appendChild(bNews);

    const bPart = box('ПАРТНЁРЫ'), pD = el('div'), pR = [];
    const addP = (p = { name: '', role: 'Партнёр' }) => {
      const r = el('div', 'border-top:1px solid #222;padding-top:8px;margin-top:8px;'), nm = inp(p.name, 'Название'), rl = inp(p.role, 'Описание'), del = mkB('Удалить', 'none', '#dc2626');
      del.style.border = 'none'; const it = { nm, rl, ok: true }; del.onclick = () => { it.ok = false; r.remove(); };
      r.append(nm, rl, del); pD.appendChild(r); pR.push(it);
    };
    SITE_DATA.partners.forEach(addP); const apB = mkB('+ Добавить партнёра'); apB.onclick = () => addP(); bPart.append(pD, apB); w.appendChild(bPart);

    const sv = mkB('СОХРАНИТЬ ИЗМЕНЕНИЯ НА САЙТ', '#f5b81c', '#000'); sv.style.width = '100%'; sv.style.padding = '14px';
    sv.onclick = async () => {
      sv.textContent = 'СОХРАНЕНИЕ...';
      const payload = { teamTag: iTag.value, mainRoster: getM(), academyRoster: getA(), staff: { nick: sN.value, fullName: sF.value, kd: sK.value, wr: sW.value }, stats: { wins: Number(wI.value) || 0, losses: Number(lI.value) || 0 }, matches: mR.filter(x => x.ok).map(x => ({ league: x.lg.value, opponent: x.op.value, date: x.dt.value, score: x.sc.value, result: x.sel.value })), news: nR.filter(x => x.ok).map(x => ({ date: x.dt.value, title: x.tt.value, text: x.tx.value })), partners: pR.filter(x => x.ok).map(x => ({ name: x.nm.value, role: x.rl.value })) };
      (const resp = await fetch('/api/data', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Pass': pass }, body: JSON.stringify(payload) });
if (resp.ok) { alert('Сохранено!'); location.reload(); } else { pass = ''; alert('Неверный пароль!'); sv.textContent = 'СОХРАНИТЬ ИЗМЕНЕНИЯ НА САЙТ'; }
};
w.appendChild(sv); modal.appendChild(w);
};
})();
