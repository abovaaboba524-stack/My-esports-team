  function openAdmin() {
    if (!pass) { const p = prompt('Пароль администратора:'); if (!p) return; pass = p; }
    modal.innerHTML = ''; modal.style.display = 'block';
    const w = el('div', 'max-width:600px;margin:0 auto;'), top = el('div', 'display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;');
    top.appendChild(el('h2', 'font-family:Oswald,sans-serif;color:#f5b81c;', 'АДМИН-ПАНЕЛЬ'));
    const cl = mkB('✕', '#222', '#fff'); cl.onclick = () => (modal.style.display = 'none'); top.appendChild(cl); w.appendChild(top);

    const bTag = box('ТЕГ КОМАНДЫ'), iTag = inp(SITE_DATA.teamTag, 'Тег'); bTag.appendChild(iTag); w.appendChild(bTag);

    const rosterUI = (title, arr) => {
      const b = box(title), ld = el('div'), rows = [];
      const add = (p = { nick: '', role: 'Игрок', verified: true, pro: false }) => {
        const r = el('div', 'border-top:1px solid #222;padding-top:8px;margin-top:8px;'), nI = inp(p.nick, 'Ник'), rI = inp(p.role, 'Роль'), vC = el('input'), pC = el('input'), del = mkB('Удалить', 'none', '#dc2626');
        vC.type = 'checkbox'; vC.checked = !!p.verified; pC.type = 'checkbox'; pC.checked = !!p.pro; del.style.border = 'none';
        const it = { nI, rI, vC, pC, ok: true }; del.onclick = () => { it.ok = false; r.remove(); };
        r.append(nI, rI, el('span', 'font-size:13px;', ' ✓ '), vC, el('span', 'font-size:13px;margin-left:10px;', ' PRO '), pC, del); ld.appendChild(r); rows.push(it);
      };
      arr.forEach(add); const ab = mkB('+ Добавить игрока'); ab.onclick = () => add(); b.append(ld, ab); w.appendChild(b);
      return () => rows.filter(x => x.ok).map(x => ({ nick: x.nI.value, role: x.rI.value, verified: x.vC.checked, pro: x.pC.checked }));
    };
    const getM = rosterUI('ОСНОВНОЙ СОСТАВ', SITE_DATA.mainRoster), getA = rosterUI('АКАДЕМИЯ', SITE_DATA.academyRoster);

    const bStf = box('ТРЕНЕР И ПЕРСОНАЛ'), sN = inp(SITE_DATA.staff.nick, 'Ник'), sF = inp(SITE_DATA.staff.fullName, 'Должность'), sK = inp(SITE_DATA.staff.kd, 'K/D'), sW = inp(SITE_DATA.staff.wr, 'WR');
    bStf.append(sN, sF, sK, sW); w.appendChild(bStf);

    const bStat = box('СТАТИСТИКА (ПОБЕДЫ / ПОРАЖЕНИЯ)'), wI = inp(SITE_DATA.stats.wins, 'Победы'), lI = inp(SITE_DATA.stats.losses, 'Поражения');
    bStat.append(wI, lI); w.appendChild(bStat);

    const bMat = box('МАТЧИ'), mD = el('div'), mR = [];
    const addM = (m = { league: 'Турнир', opponent: '', date: '04.12.2026', score: '2 : 0', result: 'win' }) => {
      const r = el('div', 'border-top:1px solid #222;padding-top:8px;margin-top:8px;'), lg = inp(m.league, 'Турнир'), op = inp(m.opponent, 'Соперник'), dt = inp(m.date, 'Дата'), sc = inp(m.score, 'Счёт'), sel = el('select', 'padding:8px;background:#1a1a1a;color:#fff;border:1px solid #333;border-radius:8px;'), del = mkB('Удалить', 'none', '#dc2626');
      sel.innerHTML = '<option value="win">Победа</option><option value="loss">Поражение</option>'; sel.value = m.result || 'win'; del.style.border = 'none';
      const it = { lg, op, dt, sc, sel, ok: true }; del.onclick = () => { it.ok = false; r.remove(); };
      r.append(lg, op, dt, sc, sel, del); mD.appendChild(r); mR.push(it);
    };
    SITE_DATA.matches.forEach(addM); const amB = mkB('+ Добавить матч'); amB.onclick = () => addM(); bMat.append(mD, amB); w.appendChild(bMat);

    const bNews = box('НОВОСТИ'), nD = el('div'), nR = [];
    const addN = (n = { date: '04.12.2026', title: '', text: '' }) => {
      const r = el('div', 'border-top:1px solid #222;padding-top:8px;margin-top:8px;'), dt = inp(n.date, 'Дата'), tt = inp(n.title, 'Заголовок'), tx = inp(n.text, 'Текст'), del = mkB('Удалить', 'none', '#dc2626');
      del.style.border = 'none'; const it = { dt, tt, tx, ok: true }; del.onclick = () => { it.ok = false; r.remove(); };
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
      const resp = await fetch('/api/data', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Pass': pass }, body: JSON.stringify(payload) });
      if (resp.ok) { alert('Сохранено!'); location.reload(); } else { pass = ''; alert('Неверный пароль!'); sv.textContent = 'СОХРАНИТЬ ИЗМЕНЕНИЯ НА САЙТ'; }
    };
    w.appendChild(sv); modal.appendChild(w);
  }

  const lion = document.querySelector('.brand-icon');
  if (lion) {
    lion.onclick = (e) => {
      e.preventDefault();
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(() => { clicks = 0; }, 2000);
      if (clicks >= 5) { clicks = 0; openAdmin(); }
    };
  }
})();
