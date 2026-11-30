// R7・R6・R5 後期中間試験 過去問＆詳細解説（全トポロジ原図・解答図SVG付き）
(function () {
  // Reusable STP original topology SVG generator (BR1-BR5 + LAN1-4 + terminals)
  function makeStpTopologySvg(opts) {
    // opts: { br1:[l,r], br5:[l,r], br3:[l,r], br2:[l,r], br4:[l,r], hasY: bool }
    const yNode = opts.hasY
      ? `<line x1="330" y1="168" x2="365" y2="168" stroke="var(--svg-stroke)" stroke-width="1.8"/>
         <rect x="365" y="155" width="32" height="26" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
         <text x="381" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">Y</text>`
      : '';
    return `
      <div class="svg-box">
        <svg viewBox="0 0 540 225" width="510" height="212">
          <!-- LAN vertical bars -->
          <line x1="55" y1="22" x2="55" y2="196" stroke="var(--svg-accent)" stroke-width="3.2"/>
          <text x="55" y="214" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN1</text>

          <line x1="175" y1="22" x2="175" y2="196" stroke="var(--svg-accent)" stroke-width="3.2"/>
          <text x="175" y="214" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN2</text>

          <line x1="330" y1="74" x2="330" y2="196" stroke="var(--svg-accent)" stroke-width="3.2"/>
          <text x="330" y="214" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN3</text>

          <line x1="468" y1="22" x2="468" y2="196" stroke="var(--svg-accent)" stroke-width="3.2"/>
          <text x="468" y="214" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN4</text>

          <!-- BR1 (LAN1 - LAN2) -->
          <line x1="55" y1="128" x2="175" y2="128" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <rect x="78" y="106" width="74" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>
          <text x="115" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR1</text>
          <text x="92" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br1[0]}</text>
          <text x="138" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br1[1]}</text>

          <!-- BR5 (LAN1 - LAN4) top bridge -->
          <line x1="55" y1="44" x2="468" y2="44" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <rect x="215" y="22" width="76" height="44" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <text x="253" y="40" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR5</text>
          <text x="230" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br5[0]}</text>
          <text x="276" y="59" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br5[1]}</text>

          <!-- BR3 (LAN2 - LAN3) -->
          <line x1="175" y1="104" x2="330" y2="104" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <rect x="215" y="82" width="76" height="44" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <text x="253" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR3</text>
          <text x="230" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br3[0]}</text>
          <text x="276" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br3[1]}</text>

          <!-- BR2 (LAN2 - LAN3) -->
          <line x1="175" y1="168" x2="330" y2="168" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <rect x="215" y="146" width="76" height="44" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <text x="253" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR2</text>
          <text x="230" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br2[0]}</text>
          <text x="276" y="183" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br2[1]}</text>

          <!-- BR4 (LAN3 - LAN4) -->
          <line x1="330" y1="104" x2="468" y2="104" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <rect x="362" y="82" width="76" height="44" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <text x="400" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR4</text>
          <text x="377" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br4[0]}</text>
          <text x="423" y="119" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">${opts.br4[1]}</text>

          <!-- Terminal X on LAN4 -->
          <line x1="468" y1="74" x2="496" y2="74" stroke="var(--svg-stroke)" stroke-width="1.8"/>
          <rect x="496" y="61" width="32" height="26" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
          <text x="512" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">X</text>

          ${yNode}
        </svg>
      </div>
    `;
  }

  // R7 Q4(2) Original Network Topology (Ellipses + Routers #1-#8)
  const R7_OSPF_TOPO_SVG = `
    <div class="svg-box">
      <svg viewBox="0 0 600 210" width="570" height="200">
        <!-- Lines connecting routers to network clouds -->
        <!-- 10.0 (cx=85,cy=105) -> #1, #2, #3 -->
        <line x1="85" y1="32" x2="85" y2="85" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="85" y1="125" x2="85" y2="170" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="138" y1="105" x2="175" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <!-- 20.0 (cx=200,cy=32) -> #1, #4 -->
        <line x1="112" y1="32" x2="148" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="252" y1="32" x2="290" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <!-- 30.0 (cx=316,cy=105) -> #3, #4, #5, #6 -->
        <line x1="227" y1="105" x2="264" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="316" y1="48" x2="316" y2="85" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="316" y1="125" x2="316" y2="170" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="368" y1="105" x2="405" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <!-- 40.0 (cx=200,cy=182) -> #2, #5 -->
        <line x1="112" y1="182" x2="148" y2="182" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="252" y1="182" x2="290" y2="182" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <!-- 60.0 (cx=430,cy=32) -> #4, #6, #7 -->
        <line x1="342" y1="32" x2="378" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="430" y1="52" x2="430" y2="90" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="482" y1="32" x2="518" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <!-- 50.0 (cx=430,cy=182) -> #5, #8 -->
        <line x1="342" y1="182" x2="378" y2="182" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="482" y1="182" x2="518" y2="182" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <!-- 70.0 (cx=544,cy=105) -> #6, #7, #8 -->
        <line x1="456" y1="105" x2="492" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="544" y1="48" x2="544" y2="85" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="544" y1="125" x2="544" y2="170" stroke="var(--svg-stroke)" stroke-width="1.8"/>

        <!-- Network Ellipses -->
        <ellipse cx="85" cy="105" rx="53" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="85" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.10.0</text>
        <text x="85" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 1</text>

        <ellipse cx="200" cy="32" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="200" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.20.0</text>
        <text x="200" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 3</text>

        <ellipse cx="316" cy="105" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="316" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.30.0</text>
        <text x="316" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 2</text>

        <ellipse cx="200" cy="182" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="200" y="179" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.40.0</text>
        <text x="200" y="192" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 1</text>

        <ellipse cx="430" cy="32" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="430" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.60.0</text>
        <text x="430" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 1</text>

        <ellipse cx="430" cy="182" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="430" y="179" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.50.0</text>
        <text x="430" y="192" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 3</text>

        <ellipse cx="544" cy="105" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="544" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.70.0</text>
        <text x="544" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 2</text>

        <!-- Router Boxes -->
        <rect x="60" y="18" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-accent)" stroke-width="2"/>
        <text x="86" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#1</text>

        <rect x="60" y="168" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="86" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#2</text>

        <rect x="175" y="91" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="201" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#3</text>

        <rect x="290" y="18" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="316" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#4</text>

        <rect x="290" y="168" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="316" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#5</text>

        <rect x="405" y="91" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="431" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#6</text>

        <rect x="518" y="18" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="544" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#7</text>

        <rect x="518" y="168" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="544" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#8</text>
      </svg>
    </div>
  `;

  // R6 Q4 Original Network Topology (#1-#7 + X link down between #6 and 168.92.60.0)
  const R6_NET_TOPO_SVG = `
    <div class="svg-box">
      <svg viewBox="0 0 600 205" width="570" height="195">
        <!-- Connections -->
        <line x1="85" y1="32" x2="85" y2="85" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="85" y1="125" x2="85" y2="165" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="138" y1="105" x2="175" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>

        <line x1="112" y1="32" x2="148" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="252" y1="32" x2="290" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>

        <line x1="227" y1="105" x2="264" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="316" y1="48" x2="316" y2="85" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="316" y1="125" x2="316" y2="165" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="368" y1="105" x2="405" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>

        <line x1="112" y1="178" x2="148" y2="178" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="252" y1="178" x2="290" y2="178" stroke="var(--svg-stroke)" stroke-width="1.8"/>

        <!-- 60.0 -> #4, #7, and DOWN link to #6 -->
        <line x1="342" y1="32" x2="378" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="482" y1="32" x2="518" y2="32" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="431" y1="52" x2="431" y2="90" stroke="var(--svg-danger)" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="431" y="77" text-anchor="middle" font-size="20" font-weight="700" fill="var(--svg-danger)">×</text>

        <!-- 50.0 -> #5, #6 -->
        <line x1="342" y1="178" x2="378" y2="178" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="431" y1="120" x2="431" y2="158" stroke="var(--svg-stroke)" stroke-width="1.8"/>

        <!-- 70.0 -> #6, #7 -->
        <line x1="457" y1="105" x2="492" y2="105" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <line x1="544" y1="48" x2="544" y2="85" stroke="var(--svg-stroke)" stroke-width="1.8"/>

        <!-- Ellipses -->
        <ellipse cx="85" cy="105" rx="53" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="85" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.10.0</text>
        <text x="85" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 1</text>

        <ellipse cx="200" cy="32" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="200" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.20.0</text>
        <text x="200" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 2</text>

        <ellipse cx="316" cy="105" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="316" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.30.0</text>
        <text x="316" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 3</text>

        <ellipse cx="200" cy="178" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="200" y="175" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.40.0</text>
        <text x="200" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 1</text>

        <ellipse cx="430" cy="32" rx="52" ry="20" fill="var(--warn-bg)" stroke="var(--warn-border)" stroke-width="1.8"/>
        <text x="430" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.60.0</text>
        <text x="430" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-danger)">Metric 3</text>

        <ellipse cx="430" cy="178" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="430" y="175" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.50.0</text>
        <text x="430" y="188" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 1</text>

        <ellipse cx="544" cy="105" rx="52" ry="20" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.5"/>
        <text x="544" y="102" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-stroke)">168.92.70.0</text>
        <text x="544" y="115" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--svg-accent)">Metric 3</text>

        <!-- Routers -->
        <rect x="60" y="18" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-accent)" stroke-width="2"/>
        <text x="86" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#1</text>
        <rect x="60" y="164" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="86" y="183" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#2</text>
        <rect x="175" y="91" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="201" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#3</text>
        <rect x="290" y="18" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="316" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#4</text>
        <rect x="290" y="164" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="316" y="183" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#5</text>
        <rect x="405" y="91" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="431" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#6</text>
        <rect x="518" y="18" width="52" height="28" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
        <text x="544" y="37" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#7</text>
      </svg>
    </div>
  `;

  window.EXAMS_DATA = {
    r7: {
      title: '令和7年度（2025/12/9 実施）中間試験 — 最新・今年度シラバス完全一致！',
      note: '第1〜7回の範囲（ディジタル信号処理・LAN・STP・IP・OSPF）がすべて出題された最新年度です。最優先で完璧にしましょう！',
      questions: [
        {
          num: '大問 1',
          title: '情報ネットワークおよびプロトコルの基礎知識',
          points: '計28点',
          subquestions: [
            {
              label: '(1) 穴埋め（各2点、計16点）',
              prompt: `
                <ul>
                  <li>情報ネットワークに求められる要素として、（①）、（②）、（③）があるが、これらはトレードオフの関係にある</li>
                  <li>通信プロトコルは（④）や（⑤）を高めるために階層化されている</li>
                  <li>OSI参照モデルは通信の機能を（⑥-1）つの階層に分類した基本モデルであるが、インターネットのプロトコルは（⑥-2）つの階層からなる</li>
                  <li>インターネットの仕様は（⑦）によって標準化され、（⑧）で公開されている</li>
                </ul>
                <div class="wordbank">語群：1, 2, 3, 4, 5, 6, 7, 8, 9, IEEE, ICANN, IETF(IETE), ITU-T, RFC, PDU, CRC, 独立性, 拡張性, 信頼性, 可用性, 汎用性, 性能, セキュリティ, オーバーヘッド, ベストエフォート</div>
              `,
              answer: `
                <strong>① セキュリティ　② 信頼性　③ 性能</strong>（①〜③順不同）<br>
                <strong>④ 独立性　⑤ 拡張性</strong>（順不同）<br>
                <strong>⑥-1：7　⑥-2：4</strong><br>
                <strong>⑦ IETF（資料誤植で語群にIETE）　⑧ RFC</strong>
                <div class="callout callout-warn"><strong>減点注意：</strong>①〜③に「可用性」と書いてしまうミスが多発！第1回まとめの「セキュリティ・信頼性・性能」を暗記。またTCP/IPモデル（インターネットのプロトコル）は<strong>4階層</strong>です（3ではない）。</div>
              `
            },
            {
              label: '(2) 正誤判定（各1点、計5点）',
              prompt: `
                <ul>
                  <li>A. コンピュータネットワークの目的は資源の共有化である</li>
                  <li>B. 無線通信は有線通信よりも敷設コストが高いが、高品質な通信が可能である</li>
                  <li>C. 通信に先立って論理的な通信路を確立しない方式をコネクションオリエンテッド型という</li>
                  <li>D. 通信エラーが発生したときは、主に再送により誤りを回復する</li>
                  <li>E. インターネットにおいては、クライアント・サーバ型の通信が多い</li>
                </ul>
              `,
              answer: `
                <strong>A: ○　B: ×　C: ×　D: ○　E: ○</strong><br>
                ・B：逆！敷設コストが高く高品質なのは<strong>有線通信</strong>。<br>
                ・C：確立「しない」のは<strong>コネクションレス型</strong>。
              `
            },
            {
              label: '(3) パリティチェック（各2点、計4点）',
              prompt: `
                【条件】データサイズ：15bit、付与するパリティ：1bit（最下位に付与、<strong>奇数パリティ</strong>）<br>
                I. <code>0x2468</code>　　II. <code>0x8F3B</code><br>
                正常値の場合は元データ（パリティ付与前のデータ）、異常値の場合は×を記入せよ。
              `,
              answer: `
                <strong>I. <code>0x1234</code>　　II. <code>×</code></strong><br>
                ・I. <code>0x2468</code> = <code>0010 0100 0110 1000</code> → 1は<strong>5個（奇数→正常）</strong>。最下位1bit除去＆右シフト → <code>001 0010 0011 0100</code> = <code>0x1234</code>。<br>
                ・II. <code>0x8F3B</code> = <code>1000 1111 0011 1011</code> → 1は1+4+2+3=<strong>10個（偶数→異常）</strong> → <code>×</code>。
              `
            },
            {
              label: '(4) 選択記述（A〜Cから1つ選択、3点）',
              prompt: `
                A. パケット交換方式の特徴について、利点・欠点と併せて説明せよ<br>
                B. コンピュータ通信における「カプセル化」とは何か、具体例と併せて説明せよ<br>
                C. インターネットにつながらない場合、OSI参照モデルのどの階層から原因を調べるべきか、理由とともに答えよ
              `,
              answer: `
                <strong>A：</strong>データを小分けに分割し、中継器で一旦蓄積してから転送する方式。利点は伝送路を複数通信で共有でき効率が良く耐障害性も高いこと。欠点は蓄積による遅延や混雑時のパケットロスが生じること。<br>
                <strong>B：</strong>上位層のPDUにヘッダを付加し、下位層のデータ部として取り込むこと。例：TCPセグメントにIPヘッダを付けてIPパケットにし、さらにEthernetヘッダを付けてフレームにする。<br>
                <strong>C：</strong>物理層（下位層）から順に上位層へ調べるべき。下位層が正常でないと上位層も通信できないため、ケーブル接続等の物理的要因から順に切り分けるのが最も効率的だから。
              `
            }
          ]
        },
        {
          num: '大問 2',
          title: 'ディジタル信号処理',
          points: '計22点',
          subquestions: [
            {
              label: '(1) 正誤・訂正（下線部が正しければ○、誤りなら正しい単語、各2点、計16点）',
              prompt: `
                <ul>
                  <li>A. スピーカーから発せられる音声は<u>ディジタル信号</u>である</li>
                  <li>B. 標本化定理では、標本化周波数は元の信号の最高周波数の<u>2倍以上</u>でなければならない</li>
                  <li>C. ディジタル化された情報を伝送路のHigh/Lowに変換して送り出す手法を<u>ベースバンド伝送</u>という</li>
                  <li>D. ブロードバンド伝送における搬送波には通常、<u>方形波</u>が用いられる</li>
                  <li>E. ブロードバンド伝送では、<u>変調</u>することで搬送波に情報を載せることができる</li>
                  <li>F. <u>多値変調</u>技術により、複数の信号がひとつの伝送路を共有して同時に利用可能となる</li>
                  <li>G. ユーザごとにタイムスロットをわけてアクセスする <u>FDMA</u> は、ディジタル音声通話やデータ通信で利用される多元接続方式である</li>
                  <li>H. OFDMは、隣接するサブキャリアの位相を<u>同期</u>させることで情報を複数のサブキャリアに分割して送信する方式である</li>
                </ul>
              `,
              answer: `
                <strong>A: アナログ信号　B: ○　C: ○　D: 正弦波　E: ○　F: 多重化　G: TDMA　H: 直交</strong><br>
                ※ Gは「タイムスロット＝時間分割」なので <strong>TDMA</strong>！Fは「複数信号で1伝送路共有」なので <strong>多重化</strong>！
              `
            },
            {
              label: '(2) A/D変換の3処理（図示＋文章、3点）',
              prompt: 'A/D変換における「標本化」「量子化」「符号化」の3つの処理についてそれぞれ説明せよ（図示してもよいが文章による説明も記述すること）。',
              answer: `
                <div class="svg-box">
                  <svg viewBox="0 0 640 120" width="600" height="112">
                    <rect x="6" y="10" width="135" height="96" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
                    <text x="73" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-stroke)">アナログ信号</text>
                    <path d="M22,72 Q45,35 72,68 T122,64" fill="none" stroke="var(--svg-accent)" stroke-width="2.5"/>

                    <text x="160" y="64" text-anchor="middle" font-size="18" fill="var(--svg-muted)">→</text>

                    <rect x="178" y="10" width="135" height="96" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
                    <text x="245" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">① 標本化</text>
                    <line x1="200" y1="88" x2="200" y2="54" stroke="var(--svg-accent)" stroke-width="2"/><circle cx="200" cy="54" r="3" fill="var(--svg-accent)"/>
                    <line x1="222" y1="88" x2="222" y2="44" stroke="var(--svg-accent)" stroke-width="2"/><circle cx="222" cy="44" r="3" fill="var(--svg-accent)"/>
                    <line x1="244" y1="88" x2="244" y2="62" stroke="var(--svg-accent)" stroke-width="2"/><circle cx="244" cy="62" r="3" fill="var(--svg-accent)"/>
                    <line x1="266" y1="88" x2="266" y2="76" stroke="var(--svg-accent)" stroke-width="2"/><circle cx="266" cy="76" r="3" fill="var(--svg-accent)"/>
                    <line x1="288" y1="88" x2="288" y2="58" stroke="var(--svg-accent)" stroke-width="2"/><circle cx="288" cy="58" r="3" fill="var(--svg-accent)"/>
                    <line x1="190" y1="88" x2="300" y2="88" stroke="var(--svg-muted)" stroke-width="1"/>

                    <text x="332" y="64" text-anchor="middle" font-size="18" fill="var(--svg-muted)">→</text>

                    <rect x="350" y="10" width="135" height="96" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
                    <text x="417" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">② 量子化</text>
                    <line x1="364" y1="45" x2="472" y2="45" stroke="var(--svg-muted)" stroke-dasharray="3,3" stroke-width="1"/>
                    <line x1="364" y1="60" x2="472" y2="60" stroke="var(--svg-muted)" stroke-dasharray="3,3" stroke-width="1"/>
                    <line x1="364" y1="75" x2="472" y2="75" stroke="var(--svg-muted)" stroke-dasharray="3,3" stroke-width="1"/>
                    <path d="M368,60 H390 V45 H412 V60 H434 V75 H456 V60 H470" fill="none" stroke="var(--svg-accent)" stroke-width="2.5"/>

                    <text x="504" y="64" text-anchor="middle" font-size="18" fill="var(--svg-muted)">→</text>

                    <rect x="522" y="10" width="112" height="96" rx="8" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
                    <text x="578" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">③ 符号化</text>
                    <text x="578" y="68" text-anchor="middle" font-size="16" font-weight="700" font-family="JetBrains Mono" fill="var(--svg-stroke)">0110…</text>
                  </svg>
                </div>
                ・<strong>標本化</strong>：連続波形から一定の時間間隔で瞬間の値（標本値）を採取する。<br>
                ・<strong>量子化</strong>：標本値の端数を四捨五入等で丸め、離散的な近似値にする。<br>
                ・<strong>符号化</strong>：量子化した値を2進数（0/1のビット列）で表現する。
              `
            },
            {
              label: '(3) 選択記述（A〜Cから1つ選択、3点）',
              prompt: `
                A. コンピュータネットワークにおいてディジタル信号が使われる理由を、アナログ信号と比較して具体的に説明せよ<br>
                B. インターネット通信で生じる遅延の中で、「処理時間遅延」と「伝搬時間遅延」があまり問題視されていない理由をそれぞれ説明せよ<br>
                C. QAMとはどのような方式か、APSKとの違いと併せて説明せよ
              `,
              answer: `
                <strong>A：</strong>減衰・ひずみ・雑音などで劣化しても、ディジタル信号は0/1の離散値なので閾値によって元の信号を容易に修復・復元できるため（アナログ信号は連続値のため正確な復元が困難）。<br>
                <strong>B：</strong>処理時間遅延は他の遅延に比べて極めて短いため。伝搬時間遅延は光速などの物理的制約で決まり、技術的工夫で短縮できないため。<br>
                <strong>C：</strong>APSKはASKとPSKを組み合わせた多値変調方式であり、QAMはAPSKの一種でビット列を格子状に対応付ける方式。信号点数を増やすことで1度に送れる情報量を増やせる。
              `
            }
          ]
        },
        {
          num: '大問 3',
          title: 'LANおよび相互接続技術',
          points: '計23点',
          subquestions: [
            {
              label: '(1) 正誤・訂正（各2点、計16点）',
              prompt: `
                <ul>
                  <li>A. Ethernetは<u>ネットワークインターフェース層</u>のプロトコルである</li>
                  <li>B. <u>光ファイバーケーブル</u>は信号同士が互いに磁界を打ち消しあうことでノイズに強い構成になっている</li>
                  <li>C. IPアドレスとMACアドレスの対応付けをするプロトコルを <u>LACP</u> という</li>
                  <li>D. 無線通信のアクセス制御方式である <u>CSMA/CD</u> は、送信前にランダム時間待つことで衝突回避する方式である</li>
                  <li>E. 個人が利用する小規模なネットワークを <u>WAN</u> といい、BluetoothやZigBeeなどの技術が用いられる</li>
                  <li>F. <u>タグVLAN</u> ではIEEE802.1X認証を利用しており、接続時に認証したユーザごとにVLANを割り当てる</li>
                  <li>G. LANの<u>広域化</u>の障害となっているのはトラヒックの増加によるレスポンスの悪さである</li>
                  <li>H. <u>ストア＆フォワード</u>方式では、中継器でフレームを格納してエラーチェックする際に遅延が発生する</li>
                </ul>
              `,
              answer: '<strong>A: ○　B: ツイストペア（より対線）　C: ARP　D: CSMA/CA　E: PAN　F: ユーザベースVLAN（認証VLAN）　G: 大規模化　H: ○</strong>'
            },
            {
              label: '(2) 接続機器の分類（各1点、計4点、複数該当あり）',
              prompt: `
                a. インターネットに接続するために必要な機器である<br>
                b. MACアドレスを学習する機能を持つ<br>
                c. VLAN機能やポートミラーリング機能を有する<br>
                d. データを変換する役割もあり、プロトコルが異なるネットワーク間の接続を可能とする<br>
                e. 減衰した信号を物理的に増幅する機能だけを持ち、論理的な処理は行わない<br>
                f. フレーム転送の際にブロードキャストがネットワーク全体に波及するおそれがある
              `,
              answer: `
                <strong>リピータ：e　／　ブリッジ：b, c, f　／　ルータ：a　／　ゲートウェイ：d</strong>
                <div class="callout callout-warn"><strong>減点注意：</strong><code>c</code>（VLAN・ポートミラーリング）は第5回スライドp.17のL2スイッチ/ブリッジの機能です（ルータではない！）。</div>
              `
            },
            {
              label: '(3) スパニングツリー構築（3点）',
              prompt: `
                次のネットワークトポロジにおいて、ブリッジBR1をルートブリッジとした際のスパニングツリーを構成せよ（各数値はポートコスト）。
                ${makeStpTopologySvg({ br1: [5, 10], br5: [10, 20], br3: [20, 10], br2: [10, 30], br4: [5, 15], hasY: false })}
              `,
              answer: `
                <strong>コスト計算（通過する全ポートを加算）：</strong><br>
                ・<strong>LAN1代表</strong>：BR1（コスト0）　／　<strong>LAN2代表</strong>：BR1（コスト0）<br>
                ・<strong>BR5</strong>：LAN1側 <code>5 + 10 = 15</code>（ルートポート確定）<br>
                ・<strong>BR2</strong>：LAN2側 <code>10 + 10 = 20</code>（ルートポート確定）<br>
                ・<strong>BR3</strong>：LAN2側 <code>10 + 20 = 30</code>（ルートポート確定）<br>
                ・<strong>LAN3代表</strong>：BR2(20) ＜ BR3(30) より <strong>BR2</strong> が代表！（BR3のLAN3側はブロック）<br>
                ・<strong>BR4</strong>：LAN3(BR2)経由 = <code>20 + 30 + 5 = 55</code> vs LAN4(BR5)経由 = <code>15 + 20 + 15 = 50</code> → <strong>LAN4側（50）がルートポート！</strong><br>
                ・<strong>LAN4代表</strong>：BR5(15) ＜ BR4(50) より <strong>BR5</strong> が代表！<br>
                <div class="svg-box">
                  <svg viewBox="0 0 460 210" width="440" height="200">
                    <rect x="195" y="10" width="70" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>
                    <text x="230" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-stroke)">BR1</text>

                    <line x1="195" y1="25" x2="110" y2="55" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="265" y1="25" x2="340" y2="55" stroke="var(--svg-stroke)" stroke-width="2"/>

                    <line x1="50" y1="55" x2="170" y2="55" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="42" y="59" text-anchor="end" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN1</text>

                    <line x1="250" y1="55" x2="410" y2="55" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="418" y="59" text-anchor="start" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN2</text>

                    <line x1="110" y1="55" x2="110" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="80" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="110" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR5</text>

                    <line x1="295" y1="55" x2="295" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="265" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="295" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR2</text>

                    <line x1="375" y1="55" x2="375" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="345" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="375" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR3</text>

                    <line x1="110" y1="113" x2="110" y2="140" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="40" y1="140" x2="185" y2="140" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="34" y="144" text-anchor="end" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN4</text>

                    <line x1="80" y1="140" x2="80" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="52" y="168" width="56" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="80" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR4</text>

                    <line x1="150" y1="140" x2="150" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="130" y="168" width="40" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="150" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">X</text>

                    <line x1="295" y1="113" x2="295" y2="140" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="245" y1="140" x2="355" y2="140" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="362" y="144" text-anchor="start" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN3</text>
                  </svg>
                </div>
                ※ BR4はLAN4の下にぶら下がる（50 ＜ 55）。BR2の下にLAN3がぶら下がる（BR3はLAN3側ブロック）。
              `
            }
          ]
        },
        {
          num: '大問 4',
          title: 'IPおよびルーティングプロトコル',
          points: '計27点',
          subquestions: [
            {
              label: '(1) 穴埋め（各2点、計16点）',
              prompt: `
                <ul>
                  <li>インターネットは（①）な規格であり、（②）制御、（③）運用を主体とする</li>
                  <li>IPアドレスは機器の（④）に割り当てられる論理的識別子である</li>
                  <li>IPv4アドレスは主に（⑤）サーバから自動的に割り当てられる</li>
                  <li>OpenFlowに代表される（⑥）はソフトウェアでネットワークを制御する技術である</li>
                  <li>OSPFはルータ間で（⑦）を交換することでリンクの接続状態を把握する</li>
                  <li>AS間のルーティングに用いられる（⑧）はパスベクトル型のプロトコルである</li>
                </ul>
                <div class="wordbank">語群：オープン, クローズ, 集中, 分散, 協調, 排他, ICMP, DHCP, NCP, IGP, BGP, LSA, CIDR, SDN, NIC</div>
              `,
              answer: `
                <strong>① オープン　② 分散　③ 協調　④ NIC　⑤ DHCP　⑥ SDN　⑦ LSA　⑧ BGP</strong>
                <div class="callout callout-warn"><strong>減点注意：</strong>④は「NCP」ではなく <strong>NIC</strong>（Network Interface Card）！</div>
              `
            },
            {
              label: '(2) OSPF：ルータ#1のSPT作成（3点）',
              prompt: `
                以下のネットワークに対してOSPFを採用する場合を考える。ルータ#1のSPT（最短パス木）を求めよ。
                ${R7_OSPF_TOPO_SVG}
              `,
              answer: `
                <strong>ダイクストラ法（候補リストCL）の確定順：</strong><br>
                ① <strong>#1</strong>(0)確定 → <code>10.0(Metric 1)</code>経由で#2(1), #3(1)、<code>20.0(Metric 3)</code>経由で#4(3)<br>
                ② <strong>#2</strong>(1)確定 → <code>40.0(Metric 1)</code>経由で#5(1+1=2)<br>
                ③ <strong>#3</strong>(1)確定 → <code>30.0(Metric 2)</code>経由で#4(1+2=3同値), #5(1+2=3>2), #6(1+2=3)<br>
                ④ <strong>#5</strong>(2)確定 → <code>50.0(Metric 3)</code>経由で#8(2+3=5)<br>
                ⑤ <strong>#4</strong>(3)確定 → <code>60.0(Metric 1)</code>経由で#6(3+1=4>3), #7(3+1=4)<br>
                ⑥ <strong>#6</strong>(3)確定 → <code>70.0(Metric 2)</code>経由で#8(3+2=5同値)、<code>60.0(1)</code>で#7(3+1=4同値)<br>
                ⑦ <strong>#7</strong>(4)確定 → ⑧ <strong>#8</strong>(5)確定（#5経由でも#6経由でも総コスト5！）<br>
                <div class="svg-box">
                  <svg viewBox="0 0 430 205" width="410" height="196">
                    <rect x="188" y="8" width="52" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>
                    <text x="214" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#1</text>

                    <!-- Edges from #1 -->
                    <line x1="192" y1="34" x2="100" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="136" y="45" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>

                    <line x1="214" y1="34" x2="214" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="223" y="54" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>

                    <line x1="236" y1="34" x2="328" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="292" y="45" font-size="11" fill="var(--svg-accent)" font-weight="700">3</text>

                    <!-- Level 2: #2, #3, #4 -->
                    <rect x="74" y="64" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="100" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#2</text>

                    <rect x="188" y="64" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="214" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#3</text>

                    <rect x="302" y="64" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="328" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#4</text>

                    <!-- Level 3: #5 under #2, #6 under #3, #7 under #4 -->
                    <line x1="100" y1="90" x2="100" y2="120" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="110" y="110" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                    <rect x="74" y="120" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="100" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#5</text>

                    <line x1="214" y1="90" x2="214" y2="120" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="224" y="110" font-size="11" fill="var(--svg-accent)" font-weight="700">2</text>
                    <rect x="188" y="120" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="214" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#6</text>

                    <line x1="328" y1="90" x2="328" y2="120" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="338" y="110" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                    <rect x="302" y="120" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="328" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#7</text>

                    <!-- Level 4: #8 under #5 (cost 3) -->
                    <line x1="100" y1="146" x2="100" y2="172" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="110" y="164" font-size="11" fill="var(--svg-accent)" font-weight="700">3</text>
                    <rect x="74" y="172" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="100" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#8</text>
                  </svg>
                </div>
                ※ 同コストの別解（#4を#3の下にコスト2、#7を#6の下にコスト1、#8を#6の下にコスト2 等）もすべて総コスト最小なので正解になります！
              `
            },
            {
              label: '(3) 正誤判定（各1点、計5点）',
              prompt: `
                <ul>
                  <li>A. IPアドレス「192.168.10.22」のクラスは<u>クラスB</u>である</li>
                  <li>B. 192.168.0.0/23 のネットワークにおいて、ホストとして使用できるアドレス個数の上限は<u>510</u>である</li>
                  <li>C. 「2001:db8::fe25:0:1」はIPv6のアドレス表記として<u>適切</u>である</li>
                  <li>D. (2)のネットワークにRIPを採用した場合、ルータ#5から168.92.20.0へのメトリックは<u>2</u>となる</li>
                  <li>E. ルーティングテーブルのNEXT HOPには、<u>目的ネットワークに属するルータのIPアドレス</u>が格納される</li>
                </ul>
              `,
              answer: `
                <strong>A: ×　B: ○　C: ○　D: ×　E: ×</strong><br>
                ・A：192は <strong>クラスC</strong>（192〜223）。<br>
                ・B：ホスト部 32-23=9bit → <code>2⁹ - 2 = 510</code>（○）。<br>
                ・C：<code>::</code>は1回のみ、先頭0省略、適切（○）。<br>
                ・D：RIPはホップ数で数える。上図より #5 は <code>168.92.30.0</code> で #4 に直結し、#4 が <code>168.92.20.0</code> に直結しているため、最小ホップ数は <strong>1</strong>！（2ではない）<br>
                ・E：NEXT HOPは「次の転送先（隣接）ルータのIPアドレス」。
              `
            },
            {
              label: '(4) 選択記述（A〜Cから1つ選択、3点）',
              prompt: `
                A. IPアドレス枯渇問題について、原因と解決策をそれぞれ具体的に説明せよ<br>
                B. RIPの利点と欠点を説明せよ<br>
                C. MPLSとは何か、利点と併せて説明せよ
              `,
              answer: '「計算・記述」タブの記述模範解答集（Q21〜Q23）を参照してください！すべて満点解答を掲載しています。'
            }
          ]
        }
      ]
    },

    r6: {
      title: '令和6年度（2024/12/5 実施）中間試験',
      note: 'RIP障害時のルーティングテーブル変化とLSA Type-1作成が出題されています。第7回の演習に最適です！',
      questions: [
        {
          num: '大問 1',
          title: '情報ネットワークの基礎',
          points: '計29点',
          subquestions: [
            {
              label: '(1) 穴埋め（各2点、計12点）',
              prompt: `
                <ul>
                  <li>現代のコンピュータネットワークの通信は（①）交換方式が主流である</li>
                  <li>（①）を用いた通信ではデータに（②）を付与し、（②）はプロトコルの上の階層から順に追加される</li>
                  <li>通信ホストを指定する識別子として（③）が用いられる</li>
                  <li>ネットワーク内の任意の1つのホストに対する通信を（④）という</li>
                  <li>受信側の受け入れ能力に合わせて送信データ量を制限することを（⑤）制御という</li>
                  <li>HDLC通信でエラーが発生した場合、（⑥）によって誤りを回復する</li>
                </ul>
              `,
              answer: '<strong>① パケット　② ヘッダ　③ アドレス　④ ユニキャスト　⑤ フロー　⑥ 再送</strong>'
            },
            {
              label: '(2) 正誤判定（各2点、計10点）',
              prompt: `
                <ul>
                  <li>A. コンピュータが普及した当初はスタンドアロンが主体であり、単体で利用することがほとんどであった</li>
                  <li>B. 全二重通信には伝送路が2つ必要である</li>
                  <li>C. 上位層のプロトコルの数は少ない</li>
                  <li>D. ウィンドウ制御によりネットワーク全体のデータ受け入れを制限できる</li>
                  <li>E. コネクションオリエンテッド型のプロトコルを用いることで通信が高速になる</li>
                </ul>
              `,
              answer: `
                <strong>A: ○　B: ×　C: ×　D: ×　E: ×</strong><br>
                ・B：多重化により1本の伝送路でも全二重通信が可能。<br>
                ・C：ワイングラスモデル！少ないのは<strong>中間層（IP・TCP/UDP）</strong>、上位層は多い。<br>
                ・D：ウィンドウ制御は<strong>フロー制御</strong>（受信側能力に合わせる）。網全体は輻輳制御。<br>
                ・E：コネクション確立やACKのオーバーヘッドがあるため速度は低下する。
              `
            },
            {
              label: '(3) 選択記述（A〜Cから1つ選択、3点）',
              prompt: `
                A. コンピュータネットワークの目的を具体的に説明せよ<br>
                B. プロトコル階層化の利点と欠点をそれぞれ説明せよ<br>
                C. 通信のルールとして定めるべき要素を2つ以上挙げ、具体的に説明せよ
              `,
              answer: '「計算・記述」タブの模範解答（Q3〜Q5）を参照。'
            },
            {
              label: '(4) パリティチェック（各2点、計4点）',
              prompt: '【条件】データサイズ15bit、最下位1bit付与、<strong>偶数パリティ</strong>。I. <code>0x34AB</code>　II. <code>0x8553</code>',
              answer: `
                <strong>I. <code>0x1A55</code>　　II. <code>×</code></strong><br>
                ・I. <code>0x34AB</code> = <code>0011 0100 1010 1011</code> → 1は2+1+2+3=<strong>8個（偶数→正常）</strong> → 右1bitシフトで <code>0x1A55</code>。<br>
                ・II. <code>0x8553</code> = <code>1000 0101 0101 0011</code> → 1は1+2+2+2=<strong>7個（奇数→異常）</strong> → <code>×</code>。
              `
            }
          ]
        },
        {
          num: '大問 2',
          title: 'LANに関する問い',
          points: '計24点',
          subquestions: [
            {
              label: '(1) 正誤・訂正（各3点、計18点）',
              prompt: `
                <ul>
                  <li>A. イーサネットは世界で最も普及している有線LANの規格であり、開発された当初の通信速度は<u>3Mbps</u>ほどであった</li>
                  <li>B. LANの内部で端末同士が通信するために使われる識別子を <u>MACアドレス</u> という</li>
                  <li>C. ケーブルの総延長が2.5kmで信号伝搬速度が5ns/mのとき、往復伝搬遅延時間は<u>25μs</u>である</li>
                  <li>D. トークンパッシングは<u>スター</u>型トポロジにおけるアクセス制御方式である</li>
                  <li>E. ネットワークをインターネットに繋ぐためには<u>リピータ</u>が必要となる</li>
                  <li>F. ブリッジの転送方式では、フレームを一度格納してから転送する<u>カットスルー</u>方式が主流である</li>
                </ul>
              `,
              answer: `
                <strong>A: ○　B: ○　C: ○　D: リング　E: ルータ　F: ストア＆フォワード</strong><br>
                ※ C検算：2.5km × 2 = 5000m、5000m × 5ns/m = 25,000ns = 25μs（○）。
              `
            },
            {
              label: '(2) スパニングツリー構築（3点）',
              prompt: `
                次のネットワークトポロジにおいて、BR1をルートブリッジとした際のスパニングツリーを構成せよ。
                ${makeStpTopologySvg({ br1: [10, 15], br5: [10, 5], br3: [5, 10], br2: [10, 5], br4: [15, 10], hasY: true })}
              `,
              answer: `
                <strong>コスト計算：</strong><br>
                ・LAN1代表=BR1、LAN2代表=BR1<br>
                ・BR5：LAN1側 <code>10+10=20</code>（RP）<br>
                ・BR3：LAN2側 <code>15+5=20</code>（RP）<br>
                ・BR2：LAN2側 <code>15+10=25</code>（RP）<br>
                ・LAN3代表：BR3(20) ＜ BR2(25) → <strong>BR3</strong>（YはLAN3の下）<br>
                ・BR4：LAN4(BR5)経由 <code>20+5+10=35</code> vs LAN3(BR3)経由 <code>20+10+15=45</code> → <strong>LAN4側(35)がRP</strong>！<br>
                ・LAN4代表：BR5(20) → LAN4の下に BR4 と X がぶら下がる！
                <div class="svg-box">
                  <svg viewBox="0 0 460 210" width="440" height="200">
                    <rect x="195" y="10" width="70" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>
                    <text x="230" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-stroke)">BR1</text>

                    <line x1="195" y1="25" x2="110" y2="55" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="265" y1="25" x2="340" y2="55" stroke="var(--svg-stroke)" stroke-width="2"/>

                    <line x1="50" y1="55" x2="170" y2="55" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="42" y="59" text-anchor="end" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN1</text>

                    <line x1="250" y1="55" x2="410" y2="55" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="418" y="59" text-anchor="start" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN2</text>

                    <line x1="110" y1="55" x2="110" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="80" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="110" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR5</text>

                    <line x1="295" y1="55" x2="295" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="265" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="295" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR3</text>

                    <line x1="375" y1="55" x2="375" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="345" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="375" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR2</text>

                    <!-- LAN4 under BR5 -->
                    <line x1="110" y1="113" x2="110" y2="140" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="40" y1="140" x2="185" y2="140" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="34" y="144" text-anchor="end" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN4</text>

                    <line x1="80" y1="140" x2="80" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="52" y="168" width="56" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="80" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR4</text>

                    <line x1="150" y1="140" x2="150" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="130" y="168" width="40" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="150" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">X</text>

                    <!-- LAN3 under BR3 + Y -->
                    <line x1="295" y1="113" x2="295" y2="140" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="245" y1="140" x2="355" y2="140" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="362" y="144" text-anchor="start" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN3</text>

                    <line x1="295" y1="140" x2="295" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="275" y="168" width="40" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="295" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">Y</text>
                  </svg>
                </div>
              `
            },
            {
              label: '(3) 選択記述（3点）',
              prompt: 'A. LANの特徴（「高速」「拡張性」） / B. CSMA/CA（「時間」「回避」） / C. LANの大規模化・広域化の問題と解決策',
              answer: '「計算・記述」タブの模範解答（Q14, Q16, Q18）を参照。'
            }
          ]
        },
        {
          num: '大問 3',
          title: 'IPに関する問い',
          points: '計25点',
          subquestions: [
            {
              label: '(1) 穴埋め（各2点、計12点）',
              prompt: `
                <ul>
                  <li>インターネットの規格は世界に公開されており、規格は（①）団体により策定・標準化されている</li>
                  <li>IP（IPv4, IPv6）はOSI参照モデルの第（②-1）層の（②-2）層に相当する</li>
                  <li>IPv4アドレスは（③）ビットの整数値で表され、数値の上では約43億個のアドレスを割り振る</li>
                  <li>IPアドレスは（④）部と（⑤）部に分けられており、（④）部はセグメントごとに重複しない値が割り振られ、（⑤）部はセグメント内で重複しない値が割り振られる</li>
                  <li>（④）と（⑤）の切れ目は（⑥）により任意に設定することができる</li>
                </ul>
              `,
              answer: '<strong>① 非営利　②-1：3　②-2：ネットワーク　③ 32　④ ネットワーク　⑤ ホスト　⑥ サブネットマスク</strong>'
            },
            {
              label: '(2) 正誤判定（各2点、計10点）',
              prompt: `
                <ul>
                  <li>A. インターネットはネットワーク同士を接続した階層構造になっている</li>
                  <li>B. インターネットはハードウェアが<u>集中制御</u>されているため故障に強い</li>
                  <li>C. IPはベストエフォートであるため、<u>パケットロスを容認しない</u></li>
                  <li>D. プライベートIPアドレスは、別の組織で重複していても問題にならない</li>
                  <li>E. ルーティングテーブルに登録されていないネットワーク宛のパケットは<u>デフォルトルート</u>に転送される</li>
                </ul>
              `,
              answer: '<strong>A: ○　B: ×（分散制御）　C: ×（パケットロスを容認する）　D: ○　E: ○</strong>'
            },
            {
              label: '(3) 選択記述（3点）',
              prompt: 'A. IPの役割 / B. コネクションレス型の理由と信頼性対応 / C. IPアドレスのクラス（ビット列の観点から）',
              answer: '「計算・記述」タブの模範解答（Q19, Q20）を参照。'
            }
          ]
        },
        {
          num: '大問 4',
          title: 'ルーティングプロトコル（RIP・OSPF・LSA）',
          points: '計22点',
          subquestions: [
            {
              label: '(1) RIP障害時のテーブル変化（3点）',
              prompt: `
                以下のネットワークで×のリンク（#6〜168.92.60.0間）に障害が発生した場合の、各ルータから「168.92.60.0」へのMetricとNext hopの変化（1〜3回目）を埋めよ。（単純ホップ数ではなく各ネットワークのMetricを使用する点に留意）
                ${R6_NET_TOPO_SVG}
              `,
              answer: `
                <div class="table-wrap">
                  <table class="data-table compact">
                    <thead><tr><th>ルータ</th><th>元</th><th>障害発生</th><th>1回目</th><th>2回目</th><th>3回目</th></tr></thead>
                    <tbody>
                      <tr><td>#1</td><td>2 / #4</td><td>2 / #4</td><td>2 / #4</td><td>2 / #4</td><td>2 / #4</td></tr>
                      <tr><td>#2</td><td>2 / #5</td><td>2 / #5</td><td><strong>2 / #5</strong></td><td><strong>3 / #1</strong></td><td><strong>3 / #1</strong></td></tr>
                      <tr><td>#3</td><td>3 / #2</td><td>3 / #2</td><td>3 / #2</td><td>3 / #2</td><td><strong>3 / #4</strong></td></tr>
                      <tr><td>#4</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td></tr>
                      <tr><td>#5</td><td>1 / #6</td><td>1 / #6</td><td><strong>3 / #2</strong></td><td><strong>3 / #2</strong></td><td><strong>3 / #4</strong></td></tr>
                      <tr><td>#6</td><td>0 / d</td><td>u / -</td><td><strong>2 / #5</strong></td><td><strong>4 / #5</strong></td><td><strong>3 / #7</strong></td></tr>
                      <tr><td>#7</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td></tr>
                    </tbody>
                  </table>
                </div>
                ※ #6は1回目で直前の#5(1)+リンク(1)=2を受け取るが、同時に#5も#6のuを受けて#2経由(2+1=3)になる。2回目で#6は3+1=4となり、3回目で#7(0)+リンク(3)=3に切り替わる。
              `
            },
            {
              label: '(2) OSPF：ルータ#1のSPT（×のリンクはダウン、3点）',
              prompt: '上のネットワーク図で×のリンクがダウンしているものとして、ルータ#1のSPTを求めよ。',
              answer: `
                <strong>最短経路とコスト：</strong><br>
                ・#1 → #2 (1) → #5 (1+1=2) → #6 (2+1=3)<br>
                ・#1 → #3 (1)<br>
                ・#1 → #4 (2) → #7 (2+3=5) ※#6経由だと 3+3=6 なので #4経由が最短！
                <div class="svg-box">
                  <svg viewBox="0 0 380 198" width="360" height="190">
                    <rect x="164" y="8" width="52" height="26" rx="6" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>
                    <text x="190" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#1</text>

                    <line x1="168" y1="34" x2="80" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="114" y="45" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                    <line x1="190" y1="34" x2="190" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="199" y="54" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                    <line x1="212" y1="34" x2="300" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="266" y="45" font-size="11" fill="var(--svg-accent)" font-weight="700">2</text>

                    <rect x="54" y="64" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="80" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#2</text>
                    <rect x="164" y="64" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="190" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#3</text>
                    <rect x="274" y="64" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="300" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#4</text>

                    <line x1="80" y1="90" x2="80" y2="118" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="90" y="109" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                    <rect x="54" y="118" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="80" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#5</text>

                    <line x1="80" y1="144" x2="80" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="90" y="160" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                    <rect x="54" y="168" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="80" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#6</text>

                    <line x1="300" y1="90" x2="300" y2="118" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <text x="310" y="109" font-size="11" fill="var(--svg-danger)" font-weight="700">3</text>
                    <rect x="274" y="118" width="52" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="300" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#7</text>
                  </svg>
                </div>
                <div class="callout callout-warn"><strong>減点注意：</strong>#4〜#7間の枝コストは <code>168.92.60.0</code> の <strong>Metric 3</strong>！ここを「2」と書き間違えて減点された答案がありました。</div>
              `
            },
            {
              label: '(3) ルータ#3およびルータ#5のLSA Type-1（各2点、計4点）',
              prompt: '上のネットワークにおけるルータ#3およびルータ#5のLSAを作成せよ。',
              answer: `
                <div class="grid-2">
                  <div>
                    <strong>LSID: #3</strong>
                    <table class="data-table compact">
                      <thead><tr><th>Link ID</th><th>Metric</th></tr></thead>
                      <tbody><tr><td>#1</td><td>1</td></tr><tr><td>#2</td><td>1</td></tr><tr><td>#4</td><td>3</td></tr><tr><td>#5</td><td>3</td></tr></tbody>
                    </table>
                  </div>
                  <div>
                    <strong>LSID: #5</strong>
                    <table class="data-table compact">
                      <thead><tr><th>Link ID</th><th>Metric</th></tr></thead>
                      <tbody><tr><td>#2</td><td>1</td></tr><tr><td>#3</td><td>3</td></tr><tr><td>#4</td><td>3</td></tr><tr><td>#6</td><td>1</td></tr></tbody>
                    </table>
                  </div>
                </div>
              `
            },
            {
              label: '(4) 正誤・訂正（各3点、計12点）',
              prompt: `
                <ul>
                  <li>A. ルーティングテーブルのNext Hopには転送先ルータの<u>ポート番号</u>が記録される</li>
                  <li>B. RIPの最大ホップ数は<u>6</u>である</li>
                  <li>C. (1)においてPoisoned Reverseを導入した場合、<u>2回</u>の情報交換で収束する</li>
                  <li>D. OSPFは<u>ブロードキャスト</u>でネットワーク情報を交換する</li>
                </ul>
              `,
              answer: `
                <strong>A: IPアドレス　B: 15　C: ○　D: マルチキャスト</strong>
                <div class="callout callout-warn"><strong>減点注意：</strong>Aに「MACアドレス」と書いてしまうミスあり！Next Hopは必ず <strong>IPアドレス</strong> です。</div>
              `
            }
          ]
        }
      ]
    },

    r5: {
      title: '令和5年度（2023/12/5 実施）中間試験',
      note: '大問1〜4が今年度の中間試験範囲です。大問5（TCP/UDP）は今年度は第9回（期末範囲）ですが参考として収録しています。',
      questions: [
        {
          num: '大問 1',
          title: '情報ネットワークおよびプロトコルの基礎知識',
          points: '計29点',
          subquestions: [
            {
              label: '(1) 穴埋め（各2点、計12点）',
              prompt: `
                <ul>
                  <li>コンピュータネットワークは資源の（①）を目的として利用されている</li>
                  <li>独立性や拡張性を高めるため、通信プロトコルは必要な機能ごとに（②）化されている</li>
                  <li>通信ホストを指定する識別子として（③）が用いられる</li>
                  <li>パケット交換方式では、交換機でパケットを（④-1）してから（④-2）する</li>
                  <li>通信に先立って確立するパスを（⑤）という</li>
                  <li>ネットワーク全体がパンクしないようにデータ受け入れを制限することを（⑥）制御という</li>
                </ul>
              `,
              answer: '<strong>① 共有　② 階層　③ アドレス　④-1 蓄積　④-2 配送　⑤ コネクション　⑥ 輻輳</strong>'
            },
            {
              label: '(2) 正誤判定（各2点、計10点）',
              prompt: `
                <ul>
                  <li>A. 通信のルールは誰でも決めることができる</li>
                  <li>B. 通信プロトコルは全世界の人に公開されている</li>
                  <li>C. パケットを用いた通信では、上位層から順にヘッダが付与される</li>
                  <li>D. HDLCは物理層のプロトコルである</li>
                  <li>E. パリティチェックやCRCにより誤りの訂正を行うことができる</li>
                </ul>
              `,
              answer: '<strong>A: ○　B: ○　C: ○　D: ×（データリンク層）　E: ×（誤り検出のみ、訂正不可）</strong>'
            },
            {
              label: '(3) 選択記述（3点）',
              prompt: 'A. 回線交換方式があまり使われない理由 / B. 誤り訂正符号より再送が主流の理由 / C. コネクションレス型の利点・欠点',
              answer: '「計算・記述」タブの模範解答（Q1, Q8, Q9）を参照。'
            },
            {
              label: '(4) パリティチェック（各2点、計4点）',
              prompt: '【条件】15bit＋最下位1bit、<strong>偶数パリティ</strong>。I. <code>0xA914</code>　II. <code>0x67AC</code>',
              answer: `
                <strong>I. <code>0x548A</code>　　II. <code>×</code></strong><br>
                ・I. <code>0xA914</code> = <code>1010 1001 0001 0100</code> → 1は6個（偶数→正常）→ 右シフト <code>0x548A</code>。<br>
                ・II. <code>0x67AC</code> = <code>0110 0111 1010 1100</code> → 1は9個（奇数→異常）→ <code>×</code>。
              `
            }
          ]
        },
        {
          num: '大問 2',
          title: 'LANに関する問い',
          points: '計21点',
          subquestions: [
            {
              label: '(1) 正誤・訂正（各3点、計12点）',
              prompt: `
                <ul>
                  <li>A. LANのアドレッシングには<u>IPアドレス</u>が利用されている</li>
                  <li>B. <u>光ファイバーケーブル</u>を用いることで遠隔地への高速通信が可能となるが、他のメディアと比べて接続が難しいため専門の知識や機器が必要である</li>
                  <li>C. イーサネットのアクセス方式ではホストが好きなタイミングで通信を行う <u>ATDM</u> が主流となっている</li>
                  <li>D. 無線通信のアクセス制御方式であるCSMA/CAは、フレーム送信前にランダム時間待つことにより衝突を<u>検知</u>する方式である</li>
                </ul>
              `,
              answer: '<strong>A: MACアドレス　B: ○　C: ○　D: 回避</strong>'
            },
            {
              label: '(2) 誤っているものを1つ選択（2点）',
              prompt: `
                a. LANの定義は「一つの組織が一つの構内で使うためのネットワーク」である<br>
                b. 開発された当初のイーサネットの通信速度は3Mbpsほどであった<br>
                c. 現在のLANはスター型の構成が主流であり、親機の故障に弱い<br>
                d. リング型トポロジによるネットワークでは、リンクが一カ所断線しても通信を継続できる<br>
                e. 基本的なトークンパッシングでは、トークンが宛先に到達するまで次のデータは送信されない
              `,
              answer: '<strong>e</strong>（トークンは宛先到達時ではなく、一周して送信元に戻りリリースされるまで解放されない）'
            },
            {
              label: '(3) 選択記述（3点）',
              prompt: 'A. LANの目的 / B. 最小フレームサイズが定められている理由 / C. 無線通信の留意点と対策',
              answer: '「計算・記述」タブの模範解答（Q14, Q15, Q17）を参照。'
            },
            {
              label: '(4) 往復伝搬遅延と最小パケットサイズ（各2点、計4点）',
              prompt: 'ケーブル総延長 2.5km、信号速度 10ns/m、伝送速度 16Mbps。I. 往復伝搬遅延時間　II. 最小パケットサイズ',
              answer: `
                <strong>I. ④ 50μs　　II. ③ 100byte</strong><br>
                ・往復距離 5000m × 10ns/m = 50,000ns = <strong>50μs</strong><br>
                ・16×10⁶ bit/s × 50×10⁻⁶ s = 800 bit = <strong>100 byte</strong>
              `
            }
          ]
        },
        {
          num: '大問 3',
          title: 'LANの相互接続技術',
          points: '計13点',
          subquestions: [
            {
              label: '(1) 正誤判定（各2点、計10点）',
              prompt: `
                <ul>
                  <li>A. LANの広域化の障害となっているのは、最小パケットサイズの増長や伝搬による電力低下である</li>
                  <li>B. リピータを用いてセグメントを分割することにより、LANの大規模化の障害を解決できる</li>
                  <li>C. 自身のネットワークをインターネットに繋ぐためにはルータが必要となる</li>
                  <li>D. ブリッジはフレーム転送の際にIPアドレスを学習する</li>
                  <li>E. カットスルー方式は壊れたフレームを破棄できる</li>
                </ul>
              `,
              answer: '<strong>A: ○　B: ×（リピータは物理層のみ）　C: ○　D: ×（MACアドレス）　E: ×（ストア＆フォワード）</strong>'
            },
            {
              label: '(2) スパニングツリー構築（3点）',
              prompt: `
                次のネットワークトポロジにおいて、BR1をルートブリッジとした際のスパニングツリーを構成せよ。
                ${makeStpTopologySvg({ br1: [15, 5], br5: [20, 10], br3: [25, 10], br2: [10, 20], br4: [15, 5], hasY: false })}
              `,
              answer: `
                <strong>コスト計算：</strong><br>
                ・BR5(LAN1): <code>15+20=35</code>、BR2(LAN2): <code>5+10=15</code>、BR3(LAN2): <code>5+25=30</code><br>
                ・LAN3代表：BR2(15) ＜ BR3(30) → <strong>BR2</strong><br>
                ・BR4：LAN3経由 <code>15+20+15=50</code> vs LAN4経由 <code>35+10+5=50</code>（LAN4側に接続）
                <div class="svg-box">
                  <svg viewBox="0 0 460 210" width="440" height="200">
                    <rect x="195" y="10" width="70" height="30" rx="6" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>
                    <text x="230" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="var(--svg-stroke)">BR1</text>

                    <line x1="195" y1="25" x2="110" y2="55" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="265" y1="25" x2="340" y2="55" stroke="var(--svg-stroke)" stroke-width="2"/>

                    <line x1="50" y1="55" x2="170" y2="55" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="42" y="59" text-anchor="end" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN1</text>

                    <line x1="250" y1="55" x2="410" y2="55" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="418" y="59" text-anchor="start" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN2</text>

                    <line x1="110" y1="55" x2="110" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="80" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="110" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR5</text>

                    <line x1="295" y1="55" x2="295" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="265" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="295" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR2</text>

                    <line x1="375" y1="55" x2="375" y2="85" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="345" y="85" width="60" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="375" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR3</text>

                    <line x1="110" y1="113" x2="110" y2="140" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="40" y1="140" x2="185" y2="140" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="34" y="144" text-anchor="end" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN4</text>

                    <line x1="80" y1="140" x2="80" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="52" y="168" width="56" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="80" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR4</text>

                    <line x1="150" y1="140" x2="150" y2="168" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <rect x="130" y="168" width="40" height="28" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <text x="150" y="187" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">X</text>

                    <line x1="295" y1="113" x2="295" y2="140" stroke="var(--svg-stroke)" stroke-width="2"/>
                    <line x1="245" y1="140" x2="355" y2="140" stroke="var(--svg-accent)" stroke-width="3"/>
                    <text x="362" y="144" text-anchor="start" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN3</text>
                  </svg>
                </div>
              `
            }
          ]
        },
        {
          num: '大問 4',
          title: 'IPに関する問い',
          points: '計16点',
          subquestions: [
            {
              label: '(1) 正誤・訂正（各3点、計12点）',
              prompt: `
                <ul>
                  <li>A. インターネットは<u>集中</u>制御・協調運用を主体としている</li>
                  <li>B. サブネットマスクを設定することで、ネットワークのサイズを調整できる</li>
                  <li>C. IPはベストエフォートであり、通信品質が保証されない</li>
                  <li>D. IPのルーティングでは、目的ネットワークと<u>宛先ホスト</u>が記録される</li>
                </ul>
              `,
              answer: '<strong>A: 分散　B: ○　C: ○　D: ネクストホップ</strong>'
            },
            {
              label: '(2) IPアドレスのクラス（各2点、計4点）',
              prompt: 'A. <code>192.165.10.10</code>　　B. <code>121.68.101.130</code>',
              answer: '<strong>A: クラスC</strong>（192〜223）　／　<strong>B: クラスA</strong>（0〜127）'
            }
          ]
        },
        {
          num: '大問 5（※今年度は期末範囲）',
          title: 'TCPおよびUDPに関する問い（参考）',
          points: '計21点',
          subquestions: [
            {
              label: '(1) プロトコル分類（①TCP ②UDP ×該当なし、計10点）',
              prompt: 'A. OSI第4層 / B. ヘッダにIPアドレス / C. ACK未達で再送 / D. チェックサムで自動回復 / E. フロー制御なし',
              answer: '<strong>A: ①,②　B: ×　C: ①　D: ×（検出のみ）　E: ②</strong>'
            },
            {
              label: '(3) 送信時間・スループット計算（各2点、計8点）',
              prompt: `
                20Mbps回線、片道伝搬時間5ms、セグメント1500B（データ1460B）。①UDP 1セグメント(A) ②UDP 100セグメント(C) ③TCP 1セグメント(B:ACK受信まで) ④TCP 100セグメント（ウィンドウサイズ20）のスループット
                <div class="svg-box">
                  <svg viewBox="0 0 600 180" width="570" height="170">
                    <!-- Left: UDP -->
                    <text x="150" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">UDP（連続送信：20Mbps / 伝搬5ms）</text>
                    <text x="80" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-stroke)">A</text>
                    <text x="230" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-stroke)">B</text>
                    <line x1="80" y1="42" x2="80" y2="170" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <line x1="230" y1="42" x2="230" y2="170" stroke="var(--svg-stroke)" stroke-width="1.8"/>

                    <polygon points="80,48 230,72 230,84 80,60" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
                    <text x="155" y="69" text-anchor="middle" font-size="10" fill="var(--svg-stroke)">セグメント1</text>
                    <polygon points="80,62 230,86 230,98 80,74" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
                    <text x="155" y="84" text-anchor="middle" font-size="10" fill="var(--svg-stroke)">セグメント2</text>
                    <text x="155" y="114" text-anchor="middle" font-size="12" fill="var(--svg-muted)">︙</text>
                    <polygon points="80,126 230,150 230,162 80,138" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
                    <text x="155" y="148" text-anchor="middle" font-size="10" fill="var(--svg-stroke)">セグメント100</text>

                    <!-- Bracket A & C -->
                    <line x1="60" y1="48" x2="60" y2="84" stroke="var(--svg-danger)" stroke-width="1.8"/>
                    <text x="54" y="70" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-danger)">(A)</text>
                    <line x1="34" y1="48" x2="34" y2="162" stroke="var(--svg-accent)" stroke-width="1.8"/>
                    <text x="28" y="110" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-accent)">(C)</text>

                    <!-- Divider -->
                    <line x1="300" y1="10" x2="300" y2="172" stroke="var(--border-strong)" stroke-dasharray="4,4"/>

                    <!-- Right: TCP -->
                    <text x="455" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">TCP（確認応答ACK待ち）</text>
                    <text x="380" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-stroke)">A</text>
                    <text x="530" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-stroke)">B</text>
                    <line x1="380" y1="42" x2="380" y2="170" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                    <line x1="530" y1="42" x2="530" y2="170" stroke="var(--svg-stroke)" stroke-width="1.8"/>

                    <polygon points="380,48 530,78 530,90 380,60" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
                    <text x="455" y="73" text-anchor="middle" font-size="10" fill="var(--svg-stroke)">セグメント1</text>
                    <line x1="530" y1="90" x2="380" y2="120" stroke="var(--svg-danger)" stroke-width="2" stroke-dasharray="4,2"/>
                    <text x="455" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-danger)">確認応答 ACK1</text>
                    <polygon points="380,122 530,152 530,164 380,134" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.4"/>
                    <text x="455" y="147" text-anchor="middle" font-size="10" fill="var(--svg-stroke)">セグメント2</text>

                    <!-- Bracket B -->
                    <line x1="360" y1="48" x2="360" y2="120" stroke="var(--svg-danger)" stroke-width="1.8"/>
                    <text x="354" y="88" text-anchor="end" font-size="11" font-weight="700" fill="var(--svg-danger)">(B)</text>
                  </svg>
                </div>
              `,
              answer: `
                ・1セグメント伝送時間 = <code>1500×8 / (20×10⁶) = 0.6 ms</code><br>
                ・① (A) = <strong>5.6 ms</strong>（伝送0.6ms + 片道伝搬5ms）<br>
                ・② (C) = <strong>65 ms</strong>（100個分の伝送 0.6×100 = 60ms + 最後の片道伝搬5ms）<br>
                ・③ (B) = <strong>10.6 ms</strong>（伝送0.6ms + 往復伝搬 5ms×2 ※ACKが戻るまで！）<br>
                ・④ <strong>10.62 Mbps</strong>（5ウィンドウ × [20個伝送12ms + 往復伝搬10ms] = 110ms → <code>1460×8×100 / 0.11 = 10.618 Mbps</code>）
              `
            }
          ]
        }
      ]
    }
  };
})();
