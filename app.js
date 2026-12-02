// 情報ネットワーク 学習サイト メインロジック
(function () {
  const PROGRESS_KEY = 'in-study-progress-v1';
  const THEME_KEY = 'in-study-theme';

  let currentPage = 'home';
  let currentLectureId = 'lec1';
  let currentExamId = 'r7';
  let progress = loadProgress();

  const SYLLABUS_ITEMS = [
    { id: 'lec1', num: '第1回', title: '情報ネットワーク概論', freq: '3大要求・交換方式・IETF/RFC' },
    { id: 'lec2', num: '第2回', title: '通信プロトコル', freq: 'OSI/TCP-IP・カプセル化・パリティ' },
    { id: 'lec3', num: '第3回', title: 'ディジタル通信技術', freq: 'A/D変換・変調・多重化(R7新出!)' },
    { id: 'lec4', num: '第4回', title: 'LANの基礎', freq: 'ARP・CSMA/CD&CA・最小フレーム・VLAN' },
    { id: 'lec5', num: '第5回', title: 'LANの相互接続技術', freq: '接続機器比較・ストア&フォワード・STP' },
    { id: 'lec6', num: '第6回', title: 'インターネットプロトコル', freq: 'クラス/CIDR・IPv6・NAT/NAPT・SDN/MPLS' },
    { id: 'lec7', num: '第7回', title: 'IPのルーティング', freq: 'RIP障害表・OSPF(SPT/LSA)・BGP' },
    { id: 'exam-r7', num: '過去問', title: 'R7 中間試験（最新）', freq: '今年度シラバス完全一致' },
    { id: 'exam-r6', num: '過去問', title: 'R6 中間試験', freq: 'RIP障害表・LSA演習' },
    { id: 'exam-r5', num: '過去問', title: 'R5 中間試験', freq: '最小パケットサイズ・基礎固め' }
  ];

  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveProgress() {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    updateProgressUI();
  }

  function updateProgressUI() {
    const doneCount = SYLLABUS_ITEMS.filter(item => progress[item.id]).length;
    const total = SYLLABUS_ITEMS.length;
    const pct = Math.round((doneCount / total) * 100);
    const countEl = document.getElementById('progress-count');
    const barEl = document.getElementById('progress-bar-fill');
    if (countEl) countEl.textContent = `${doneCount} / ${total} 完了 (${pct}%)`;
    if (barEl) barEl.style.width = `${pct}%`;
  }

  // ==================== Navigation ====================
  function showPage(pageId) {
    currentPage = pageId;
    document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === `page-${pageId}`));
    document.querySelectorAll('[data-nav]').forEach(btn => {
      if (btn.classList.contains('nav-btn') || btn.classList.contains('mnav-btn')) {
        btn.classList.toggle('active', btn.dataset.nav === pageId);
      }
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (location.hash !== `#${pageId}`) {
      history.replaceState(null, '', `#${pageId}`);
    }
  }

  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      showPage(el.dataset.nav);
    });
  });

  // ==================== Theme Toggle ====================
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
  });

  // ==================== Red-Sheet Memorization ====================
  const redsheetBtn = document.getElementById('redsheet-toggle');
  redsheetBtn.addEventListener('click', () => {
    const isOn = document.body.classList.toggle('redsheet-on');
    redsheetBtn.setAttribute('aria-pressed', String(isOn));
    if (!isOn) {
      document.querySelectorAll('.cloze.revealed').forEach(el => el.classList.remove('revealed'));
    }
  });

  document.addEventListener('click', (e) => {
    const cloze = e.target.closest('.cloze');
    if (!cloze) return;
    const inDescRed = cloze.closest('#method-pane-desc.desc-redsheet');
    if (document.body.classList.contains('redsheet-on') || inDescRed) {
      cloze.classList.toggle('revealed');
    }
  });

  // ==================== Home Checklist ====================
  function renderSyllabusChecklist() {
    const tbody = document.getElementById('syllabus-checklist');
    tbody.innerHTML = SYLLABUS_ITEMS.map(item => `
      <tr>
        <td><strong>${item.num}</strong></td>
        <td>
          <button class="link-btn" data-jump-item="${item.id}">${item.title}</button>
        </td>
        <td>${item.freq}</td>
        <td style="text-align:center;">
          <input type="checkbox" data-check-id="${item.id}" ${progress[item.id] ? 'checked' : ''} aria-label="${item.title} 完了" />
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('input[data-check-id]').forEach(cb => {
      cb.addEventListener('change', () => {
        progress[cb.dataset.checkId] = cb.checked;
        saveProgress();
      });
    });

    tbody.querySelectorAll('[data-jump-item]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.jumpItem;
        if (id.startsWith('lec')) {
          currentLectureId = id;
          renderLectures();
          showPage('lectures');
        } else {
          currentExamId = id.replace('exam-', '');
          renderExam();
          showPage('exams');
        }
      });
    });

    document.querySelectorAll('[data-exam-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentExamId = btn.dataset.examJump;
        renderExam();
        showPage('exams');
      });
    });

    updateProgressUI();
  }

  // ==================== Lectures Page ====================
  function renderLectures(filterText = '') {
    const tabsEl = document.getElementById('lecture-tabs');
    const contentEl = document.getElementById('lecture-content');
    const query = filterText.trim().toLowerCase();

    tabsEl.innerHTML = window.LECTURES_DATA.map(lec => `
      <button class="pill-tab ${!query && lec.id === currentLectureId ? 'active' : ''}" data-lec="${lec.id}">
        ${lec.num} ${lec.title}
      </button>
    `).join('');

    tabsEl.querySelectorAll('[data-lec]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('lecture-search').value = '';
        currentLectureId = btn.dataset.lec;
        renderLectures('');
      });
    });

    const targetLectures = query
      ? window.LECTURES_DATA.filter(lec => {
          const blob = (lec.title + lec.summaryBullets.join(' ') + lec.sections.map(s => s.heading + s.html).join(' ')).toLowerCase();
          return blob.includes(query);
        })
      : window.LECTURES_DATA.filter(lec => lec.id === currentLectureId);

    if (targetLectures.length === 0) {
      contentEl.innerHTML = `<div class="card"><p class="muted">「${filterText}」に一致する項目は見つかりませんでした。</p></div>`;
      return;
    }

    contentEl.innerHTML = targetLectures.map(lec => `
      <div class="card">
        <div class="q-header">
          <h2>${lec.num}：${lec.title}</h2>
          <span class="q-badge">頻出：${lec.freq}</span>
        </div>
        <div class="callout callout-info">
          <strong>スライド「今日のまとめ」＆ワークシート穴埋め（クリックで暗記確認）</strong>
          <ul style="margin:8px 0 0; padding-left:20px;">
            ${lec.summaryBullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
        </div>
        ${lec.sections.map(sec => `
          <div class="sub-q">
            <h3>${sec.heading}</h3>
            ${sec.html}
          </div>
        `).join('')}
      </div>
    `).join('');
  }

  document.getElementById('lecture-search').addEventListener('input', (e) => {
    renderLectures(e.target.value);
  });

  // ==================== Methods & Descriptive Page ====================
  function renderMethods() {
    const calcPane = document.getElementById('method-pane-calc');
    calcPane.innerHTML = window.METHODS_DATA.calcGuides.map(g => `
      <div class="card" id="${g.id}">
        <div class="q-header">
          <h2>${g.title}</h2>
          <span class="q-badge">${g.badge}</span>
        </div>
        ${g.html}
      </div>
    `).join('');

    const descPane = document.getElementById('method-pane-desc');
    descPane.classList.add('desc-redsheet');
    descPane.innerHTML = `
      <div class="exam-meta">
        <div>
          <strong>記述・論述 赤シート暗記モード（全${window.METHODS_DATA.descriptiveList.length}問）</strong>
          <p class="muted" style="margin-top:2px;">赤い部分をタップすると1つずつめくれます。白紙から思い出したい時は「全文を隠す」を使えます。</p>
        </div>
        <div class="desc-controls">
          <button class="btn btn-sm btn-redsheet active" id="desc-redsheet-toggle" aria-pressed="true">赤シート：ON</button>
          <button class="btn btn-sm btn-secondary" id="desc-reset-cloze">めくりをリセット</button>
          <button class="btn btn-sm btn-secondary" id="desc-toggle-all-box">全文を隠す</button>
        </div>
      </div>
      ${window.METHODS_DATA.descriptiveList.map((d, idx) => `
        <div class="q-card">
          <div class="q-header">
            <h3 class="q-title">Q${idx + 1}. ${d.q}</h3>
            <span class="q-badge">${d.tag}</span>
          </div>
          <div class="kw-tags">
            ${d.keywords.map(k => `<span class="kw-tag">${k}</span>`).join('')}
          </div>
          <div class="desc-answer-box open">
            <div class="desc-answer-head">
              <span class="ans-label">模範解答（赤字タップで確認）</span>
              <button class="link-btn desc-card-hide" data-desc-hide>全文を隠す</button>
            </div>
            <div class="desc-answer-body">${d.answer}</div>
          </div>
        </div>
      `).join('')}
    `;

    const descRedBtn = document.getElementById('desc-redsheet-toggle');
    descRedBtn.addEventListener('click', () => {
      const isOn = descPane.classList.toggle('desc-redsheet');
      descRedBtn.classList.toggle('active', isOn);
      descRedBtn.setAttribute('aria-pressed', String(isOn));
      descRedBtn.textContent = isOn ? '赤シート：ON' : '赤シート：OFF';
      if (!isOn) {
        descPane.querySelectorAll('.cloze.revealed').forEach(el => el.classList.remove('revealed'));
      }
    });

    document.getElementById('desc-reset-cloze').addEventListener('click', () => {
      if (!descPane.classList.contains('desc-redsheet')) {
        descPane.classList.add('desc-redsheet');
        descRedBtn.classList.add('active');
        descRedBtn.setAttribute('aria-pressed', 'true');
        descRedBtn.textContent = '赤シート：ON';
      }
      descPane.querySelectorAll('.cloze.revealed').forEach(el => el.classList.remove('revealed'));
    });

    const toggleAllBtn = document.getElementById('desc-toggle-all-box');
    let allHidden = false;
    toggleAllBtn.addEventListener('click', () => {
      allHidden = !allHidden;
      descPane.querySelectorAll('.desc-answer-box').forEach(box => {
        box.classList.toggle('collapsed', allHidden);
        const btn = box.querySelector('[data-desc-hide]');
        if (btn) btn.textContent = allHidden ? '模範解答を表示' : '全文を隠す';
      });
      toggleAllBtn.textContent = allHidden ? '全文を表示' : '全文を隠す';
    });

    descPane.querySelectorAll('[data-desc-hide]').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = btn.closest('.desc-answer-box');
        const collapsed = box.classList.toggle('collapsed');
        btn.textContent = collapsed ? '模範解答を表示' : '全文を隠す';
      });
    });

    document.querySelectorAll('[data-method-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.methodTab;
        document.querySelectorAll('[data-method-tab]').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.method-pane').forEach(p => p.classList.toggle('active', p.id === `method-pane-${target}`));
      });
    });
  }

  // ==================== Interactive Calculators ====================
  function updateParityTool() {
    const raw = document.getElementById('tool-parity-hex').value.trim().replace(/^0x/i, '');
    const mode = document.getElementById('tool-parity-mode').value;
    const out = document.getElementById('tool-parity-out');
    if (!/^[0-9a-fA-F]{1,4}$/.test(raw)) {
      out.innerHTML = '<span style="color:var(--err-text)">1〜4桁の16進数（0-9, A-F）を入力してください。</span>';
      return;
    }
    const val = parseInt(raw, 16);
    const bin = val.toString(2).padStart(16, '0');
    const grouped = bin.match(/.{4}/g).join(' ');
    const ones = (bin.match(/1/g) || []).length;
    const isOk = mode === 'even' ? ones % 2 === 0 : ones % 2 === 1;
    const origVal = val >> 1;
    const origHex = '0x' + origVal.toString(16).toUpperCase().padStart(4, '0');
    const origBin = origVal.toString(2).padStart(16, '0').match(/.{4}/g).join(' ');

    out.innerHTML = `
      <div><strong>2進数（16bit）：</strong> <code>${grouped}</code>（最下位パリティビット：<code>${bin[15]}</code>）</div>
      <div><strong>「1」の個数：</strong> <strong>${ones}個</strong>（${ones % 2 === 0 ? '偶数' : '奇数'}）</div>
      <div><strong>判定（${mode === 'even' ? '偶数' : '奇数'}パリティ）：</strong> ${
        isOk
          ? `<strong style="color:var(--ok-text)">正常 ○</strong> → 元データ：<code>${origHex}</code>（2進：<code>${origBin}</code>）`
          : `<strong style="color:var(--err-text)">異常 ×</strong>（エラー検出！）`
      }</div>
    `;
  }

  function updatePropTool() {
    const km = parseFloat(document.getElementById('tool-prop-km').value) || 0;
    const nsPerM = parseFloat(document.getElementById('tool-prop-ns').value) || 0;
    const mbps = parseFloat(document.getElementById('tool-prop-mbps').value) || 0;
    const roundTripM = km * 2 * 1000;
    const rttNs = roundTripM * nsPerM;
    const rttUs = rttNs / 1000;
    const minBits = mbps * 1e6 * (rttNs * 1e-9);
    const minBytes = minBits / 8;

    document.getElementById('tool-prop-out').innerHTML = `
      <div><strong>往復距離：</strong> ${km} km × 2 = <code>${roundTripM.toLocaleString()} m</code></div>
      <div><strong>往復伝搬遅延 2τ：</strong> <code>${rttNs.toLocaleString()} ns</code> = <strong>${rttUs} μs</strong></div>
      <div><strong>最小フレームサイズ：</strong> <code>${minBits.toLocaleString()} bit</code> = <strong>${minBytes.toLocaleString()} byte</strong></div>
    `;
  }

  function updateIpTool() {
    const ipStr = document.getElementById('tool-ip-addr').value.trim();
    const prefix = parseInt(document.getElementById('tool-ip-prefix').value, 10);
    const out = document.getElementById('tool-ip-out');
    const parts = ipStr.split('.').map(Number);
    if (parts.length !== 4 || parts.some(n => Number.isNaN(n) || n < 0 || n > 255) || prefix < 1 || prefix > 30) {
      out.innerHTML = '<span style="color:var(--err-text)">正しいIPv4アドレスとプレフィックス（1〜30）を入力してください。</span>';
      return;
    }
    const first = parts[0];
    let cls = 'クラスE（予約）';
    if (first <= 127) cls = 'クラスA（0〜127）';
    else if (first <= 191) cls = 'クラスB（128〜191）';
    else if (first <= 223) cls = 'クラスC（192〜223）';
    else if (first <= 239) cls = 'クラスD（マルチキャスト）';

    const ipInt = ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
    const maskInt = (0xFFFFFFFF << (32 - prefix)) >>> 0;
    const netInt = (ipInt & maskInt) >>> 0;
    const bcInt = (netInt | (~maskInt >>> 0)) >>> 0;
    const intToIp = (n) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
    const hostBits = 32 - prefix;
    const usable = Math.pow(2, hostBits) - 2;

    out.innerHTML = `
      <div><strong>クラス判定：</strong> <strong>${cls}</strong></div>
      <div><strong>サブネットマスク：</strong> <code>${intToIp(maskInt)}</code>（ホスト部 ${hostBits}bit）</div>
      <div><strong>ネットワークアドレス：</strong> <code>${intToIp(netInt)}</code></div>
      <div><strong>ブロードキャストアドレス：</strong> <code>${intToIp(bcInt)}</code></div>
      <div><strong>使用可能ホスト数：</strong> <code>2^${hostBits} - 2</code> = <strong>${usable.toLocaleString()} 個</strong></div>
    `;
  }

  function updateTxTool() {
    const bytes = parseFloat(document.getElementById('tool-tx-bytes').value) || 0;
    const mbps = parseFloat(document.getElementById('tool-tx-mbps').value) || 1;
    const propMs = parseFloat(document.getElementById('tool-tx-prop').value) || 0;
    const bits = bytes * 8;
    const txMs = (bits / (mbps * 1e6)) * 1000;
    const oneWayMs = txMs + propMs;
    const rttTotalMs = txMs + propMs * 2;

    document.getElementById('tool-tx-out').innerHTML = `
      <div><strong>データ量：</strong> <code>${bytes.toLocaleString()} B × 8 = ${bits.toLocaleString()} bit</code></div>
      <div><strong>伝送時間（送り出しのみ）：</strong> <strong>${Number(txMs.toFixed(4))} ms</strong>（${Number((txMs / 1000).toFixed(6))} s）</div>
      <div><strong>片道到達時間（伝送＋伝搬）：</strong> <strong>${Number(oneWayMs.toFixed(4))} ms</strong></div>
      <div><strong>ACK受信まで（伝送＋往復伝搬）：</strong> <strong>${Number(rttTotalMs.toFixed(4))} ms</strong></div>
    `;
  }

  function initTools() {
    ['tool-parity-hex', 'tool-parity-mode'].forEach(id => document.getElementById(id).addEventListener('input', updateParityTool));
    ['tool-prop-km', 'tool-prop-ns', 'tool-prop-mbps'].forEach(id => document.getElementById(id).addEventListener('input', updatePropTool));
    ['tool-ip-addr', 'tool-ip-prefix'].forEach(id => document.getElementById(id).addEventListener('input', updateIpTool));
    ['tool-tx-bytes', 'tool-tx-mbps', 'tool-tx-prop'].forEach(id => document.getElementById(id).addEventListener('input', updateTxTool));

    document.querySelectorAll('[data-parity]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [hex, mode] = btn.dataset.parity.split(',');
        document.getElementById('tool-parity-hex').value = hex;
        document.getElementById('tool-parity-mode').value = mode;
        updateParityTool();
      });
    });
    document.querySelectorAll('[data-prop]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [km, ns, mbps] = btn.dataset.prop.split(',');
        document.getElementById('tool-prop-km').value = km;
        document.getElementById('tool-prop-ns').value = ns;
        document.getElementById('tool-prop-mbps').value = mbps;
        updatePropTool();
      });
    });
    document.querySelectorAll('[data-ip]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [ip, pre] = btn.dataset.ip.split(',');
        document.getElementById('tool-ip-addr').value = ip;
        document.getElementById('tool-ip-prefix').value = pre;
        updateIpTool();
      });
    });
    document.querySelectorAll('[data-tx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [b, m, p] = btn.dataset.tx.split(',');
        document.getElementById('tool-tx-bytes').value = b;
        document.getElementById('tool-tx-mbps').value = m;
        document.getElementById('tool-tx-prop').value = p;
        updateTxTool();
      });
    });

    updateParityTool();
    updatePropTool();
    updateIpTool();
    updateTxTool();
  }

  // ==================== Exams Page ====================
  function renderExam() {
    document.querySelectorAll('#exam-tabs [data-exam]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.exam === currentExamId);
    });

    const exam = window.EXAMS_DATA[currentExamId];
    const container = document.getElementById('exam-content');
    container.innerHTML = `
      <div class="exam-meta">
        <div>
          <strong>${exam.title}</strong>
          <p class="muted" style="margin-top:4px;">${exam.note}</p>
        </div>
      </div>
      ${exam.questions.map(q => `
        <div class="q-card">
          <div class="q-header">
            <h2 class="q-title">${q.num}：${q.title}</h2>
            <span class="q-badge">${q.points}</span>
          </div>
          ${q.subquestions.map(sq => `
            <div class="sub-q">
              <h3>${sq.label}</h3>
              <div class="q-prompt">${sq.prompt}</div>
              <button class="ans-toggle" data-toggle-next>解答・解説を表示</button>
              <div class="ans-box">
                <span class="ans-label">解答・解説</span>
                ${sq.answer}
              </div>
            </div>
          `).join('')}
        </div>
      `).join('')}
    `;
  }

  document.querySelectorAll('#exam-tabs [data-exam]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentExamId = btn.dataset.exam;
      renderExam();
    });
  });

  document.getElementById('btn-show-all-ans').addEventListener('click', () => {
    document.querySelectorAll('#exam-content .ans-box').forEach(b => b.classList.add('open'));
    document.querySelectorAll('#exam-content .ans-toggle').forEach(b => b.textContent = '解答・解説を隠す');
  });

  document.getElementById('btn-hide-all-ans').addEventListener('click', () => {
    document.querySelectorAll('#exam-content .ans-box').forEach(b => b.classList.remove('open'));
    document.querySelectorAll('#exam-content .ans-toggle').forEach(b => b.textContent = '解答・解説を表示');
  });

  // Global answer toggle handler
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-toggle-next]');
    if (!btn) return;
    const box = btn.nextElementSibling;
    if (!box) return;
    const open = box.classList.toggle('open');
    const isDesc = btn.textContent.includes('模範');
    btn.textContent = open
      ? (isDesc ? '模範解答を隠す' : '解答・解説を隠す')
      : (isDesc ? '模範解答を表示' : '解答・解説を表示');
  });

  // ==================== Init ====================
  renderSyllabusChecklist();
  renderLectures();
  renderMethods();
  initTools();
  renderExam();

  const initialHash = location.hash.replace('#', '');
  if (['home', 'lectures', 'methods', 'exams'].includes(initialHash)) {
    showPage(initialHash);
  }
})();
