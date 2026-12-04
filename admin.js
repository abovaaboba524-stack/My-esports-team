(async function () {
  const el = (tag, css = '', text = '') => {
    const node = document.createElement(tag);
    if (css) node.style.cssText = css;
    if (text) node.textContent = text;
    return node;
  };

  function refreshPage() {
    renderPlayers(SITE_DATA.mainRoster, 'mainRosterGrid');
    renderPlayers(SITE_DATA.academyRoster, 'academyRosterGrid');
    const mL = String(SITE_DATA.mainRoster.length).padStart(2, '0');
    const aL = String(SITE_DATA.academyRoster.length).padStart(2, '0');
    document.getElementById('mainCount').innerHTML = mL + '<span>PLAYERS</span>';
    document.getElementById('mainCountBox').innerHTML = mL + '<span>PLAYERS</span>';
    document.getElementById('academyCount').innerHTML = aL + '<span>PLAYERS</span>';
    document.getElementById('academyCountBox').innerHTML = aL + '<span>PLAYERS</span>';

    document.getElementById('staffContainer').innerHTML =
      '<div class="staff-card"><div class="staff-banner"><div class="staff-jersey">' + SITE_DATA.teamTag + '</div></div>' +
      '<div class="staff-body"><div class="eyebrow" style="margin-bottom:4px;">ПЕРСОНАЛ</div>' +
      '<div class="staff-tags"><strong style="font-size:22px;">' + SITE_DATA.staff.nick + '</strong><span class="tag-outline">👑 PRO</span><span class="tag-outline">✓ VERIFIED</span></div>' +
      '<div style="color:var(--muted);font-size:14px;">' + SITE_DATA.staff.fullName + '</div>' +
      '<div class="staff-stats"><div>K/D <strong>' + SITE_DATA.staff.kd + '</strong></div><div>WR <strong>' + SITE_DATA.staff.wr + '</strong></div></div></div></div>';

    document.getElementById('matchesList').innerHTML = SITE_DATA.matches.map(m =>
      '<div class="match-item"><div><div class="match-league">' + m.league + '</div><div class="match-teams">' + SITE_DATA.teamTag + ' <span>VS</span> ' + m.opponent + '</div><div class="match-date">' + m.date + '</div></div>' +
      '<div class="match-score ' + m.result + '">' + m.score + '</div></div>'
    ).join('');

    const tot = Number(SITE_DATA.stats.wins) + Number(SITE_DATA.stats.losses);
    const wP = tot ? Math.round((Number(SITE_DATA.stats.wins) / tot) * 100) : 0;
    document.getElementById('statsGrid').innerHTML =
      '<div class="stat-card full"><div class="stat-title">Всего матчей</div><div class="stat-value">' + tot.toLocaleString('ru-RU') + '</div><div class="winrate-bar"><div class="winrate-fill" style="width:' + wP + '%"></div></div></div>' +
      '<div class="stat-card"><div class="stat-title">Победы · ' + wP + '%</div><div class="stat-value green">' + Number(SITE_DATA.stats.wins).toLocaleString('ru-RU') + '</div></div>' +
      '<div class="stat-card"><div class="stat-title">Поражения · ' + (100 - wP) + '%</div><div class="stat-value red">' + Number(SITE_DATA.stats.losses).toLocaleString('ru-RU') + '</div></div>';

    document.getElementById('newsList').innerHTML = SITE_DATA.news.map(n =>
      '<article class="news-card"><div class="news-meta">НОВОСТИ · ' + n.date + '</div><div class="news-title">' + n.title + '</div><p class="news-text">' + n.text + '</p></article>'
    ).join('');

    document.getElementById('partnersGrid').innerHTML = SITE_DATA.partners.map(p =>
      '<div class="partner-card"><div class="partner-name">' + p.name + '</div><div class="partner-role">' + p.role + '</div></div>'
    ).join('');
  }

  try {
    const res = await fetch('/api/data');
    const dbData = await res.json();
    if (dbData && typeof dbData === 'object') {
      Object.assign(SITE_DATA, dbData);
      refreshPage();
    }
  } catch (e) {}

  const nav = document.querySelector('.nav-actions');
  const admBtn = el('button', '', '⚙️');
  admBtn.className = 'icon-btn';
  nav.insertBefore(admBtn, document.getElementById('burgerBtn'));

  const modal = el('div', 'display:none;position:fixed;inset:0;background:rgba(0,0,0,0.95);z-index:999;overflow-y:auto;padding:20px 16px 60px;color:#fff;font-family:Inter,sans-serif;');
  document.body.appendChild(modal);

  let pass = '';
  const mkInput = (val, ph) => {
    const i = el('input', 'width:100%;padding:10px;margin:4px 0
                 const nm = mkInput(p.name, 'Название'), rl = mkInput(p.role, 'Описание');
      const del = mkBtn('Удалить', 'none', '#dc2626'); del.style.border = 'none';
      const item = { nm, rl, active: true };
      del.onclick = () => { item.active = false; row.remove(); };
      row.append(nm, rl, del);
      pDiv.appendChild(row);
      pRows.push(item);
    };
    SITE_DATA.partners.forEach(addPartRow);
    const addPB = mkBtn('+ Добавить партнёра'); addPB.onclick = () => addPartRow();
    pBox.append(pDiv, addPB); wrap.appendChild(pBox);

    const saveB = mkBtn('СОХРАНИТЬ ИЗМЕНЕНИЯ НА САЙТ', '#f5b81c', '#000');
    saveB.style.width = '100%'; saveB.style.padding = '14px';
    saveB.onclick = async () => {
      saveB.textContent = 'СОХРАНЕНИЕ...';
      const payload = {
        teamTag: tagInp.value,
        mainRoster: getMain(),
        academyRoster: getAcad(),
        staff: { nick: sNick.value, fullName: sName.value, kd: sKd.value, wr: sWr.value },
        stats: { wins: Number(wInp.value) || 0, losses: Number(lInp.value) || 0 },
        matches: mRows.filter(r => r.active).map(r => ({ league: r.lg.value, opponent: r.op.value, date: r.dt.value, score: r.sc.value, result: r.resSel.value })),
        news: nRows.filter(r => r.active).map(r => ({ date: r.dt.value, title: r.tt.value, text: r.tx.value })),
        partners: pRows.filter(r => r.active).map(r => ({ name: r.nm.value, role: r.rl.value }))
      };
      const resp = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-Admin-Pass': pass },
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        alert('Сохранено!');
        location.reload();
      } else {
        pass = '';
        alert('Неверный пароль!');
        saveB.textContent = 'СОХРАНИТЬ ИЗМЕНЕНИЯ НА САЙТ';
      }
    };
    wrap.appendChild(saveB);
    modal.appendChild(wrap);
  };
})();
