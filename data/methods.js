// 計算・作図マニュアル（全6パターンSVG図解付き）＆ 記述問題 模範解答集
window.METHODS_DATA = {
  calcGuides: [
    {
      id: 'calc-parity',
      title: '1. パリティチェック（毎年必出・4点満点確実！）',
      badge: 'R5・R6・R7 全年出題',
      html: `
        <div class="callout callout-warn">
          <strong>最大の罠：</strong>「<strong>偶数パリティ</strong>（R5/R6）」か「<strong>奇数パリティ</strong>（R7）」かを問題文で必ず確認！
        </div>
        <div class="svg-box">
          <svg viewBox="0 0 640 165" width="620" height="160">
            <text x="14" y="20" font-size="12" font-weight="700" fill="var(--svg-accent)">受信データ 0x2468（16bit = 元データ15bit + 最下位パリティ1bit、奇数パリティの例）</text>
            <!-- 16bit boxes -->
            <rect x="14" y="30" width="130" height="30" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="79" y="50" text-anchor="middle" font-size="13" font-family="JetBrains Mono" fill="var(--svg-stroke)">0 0 1 0</text>
            <text x="79" y="74" text-anchor="middle" font-size="11" fill="var(--svg-muted)">2 (1が1個)</text>

            <rect x="154" y="30" width="130" height="30" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="219" y="50" text-anchor="middle" font-size="13" font-family="JetBrains Mono" fill="var(--svg-stroke)">0 1 0 0</text>
            <text x="219" y="74" text-anchor="middle" font-size="11" fill="var(--svg-muted)">4 (1が1個)</text>

            <rect x="294" y="30" width="130" height="30" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="359" y="50" text-anchor="middle" font-size="13" font-family="JetBrains Mono" fill="var(--svg-stroke)">0 1 1 0</text>
            <text x="359" y="74" text-anchor="middle" font-size="11" fill="var(--svg-muted)">6 (1が2個)</text>

            <rect x="434" y="30" width="98" height="30" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="483" y="50" text-anchor="middle" font-size="13" font-family="JetBrains Mono" fill="var(--svg-stroke)">1 0 0</text>
            <rect x="536" y="30" width="32" height="30" rx="5" fill="var(--err-bg)" stroke="var(--svg-danger)" stroke-width="1.8"/>
            <text x="552" y="50" text-anchor="middle" font-size="13" font-weight="700" font-family="JetBrains Mono" fill="var(--svg-danger)">0</text>
            <text x="500" y="74" text-anchor="middle" font-size="11" fill="var(--svg-muted)">8 (1が1個) / 右端=パリティ</text>

            <!-- Arrow down -->
            <text x="315" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">↓ 1の合計 = 5個（奇数→正常○） → 右端1bitを捨てて全体を1bit右シフト（左端に0を補う）</text>

            <!-- Shifted 16bit boxes -->
            <rect x="14" y="110" width="130" height="30" rx="5" fill="var(--ok-bg)" stroke="var(--ok-border)" stroke-width="1.5"/>
            <text x="79" y="130" text-anchor="middle" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--svg-stroke)">0 0 0 1</text>
            <text x="79" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">1</text>

            <rect x="154" y="110" width="130" height="30" rx="5" fill="var(--ok-bg)" stroke="var(--ok-border)" stroke-width="1.5"/>
            <text x="219" y="130" text-anchor="middle" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--svg-stroke)">0 0 1 0</text>
            <text x="219" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">2</text>

            <rect x="294" y="110" width="130" height="30" rx="5" fill="var(--ok-bg)" stroke="var(--ok-border)" stroke-width="1.5"/>
            <text x="359" y="130" text-anchor="middle" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--svg-stroke)">0 0 1 1</text>
            <text x="359" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">3</text>

            <rect x="434" y="110" width="134" height="30" rx="5" fill="var(--ok-bg)" stroke="var(--ok-border)" stroke-width="1.5"/>
            <text x="501" y="130" text-anchor="middle" font-size="13" font-family="JetBrains Mono" font-weight="700" fill="var(--svg-stroke)">0 1 0 0</text>
            <text x="501" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">4  ⇒ 元データ 0x1234</text>
          </svg>
        </div>
        <h4>解く手順（4ステップ）</h4>
        <ol class="step-list">
          <li><strong>16進数4桁 → 2進数16bit</strong> に変換する（1桁＝4bit：<code>A=1010, B=1011, C=1100, D=1101, E=1110, F=1111</code>）。</li>
          <li><strong>「1」の個数を数えて正常/異常を判定</strong>する。
            <ul>
              <li>偶数パリティ → 1の個数が<strong>偶数なら正常</strong>、奇数なら異常（<code>×</code>）。</li>
              <li>奇数パリティ → 1の個数が<strong>奇数なら正常</strong>、偶数なら異常（<code>×</code>）。</li>
            </ul>
          </li>
          <li><strong>正常の場合のみ、最下位1bit（パリティビット）を取り除き、1bit右にシフト</strong>して左端に <code>0</code> を補う（＝15bitの元データにする）。</li>
          <li>右から4bitずつ区切って<strong>16進数に戻す</strong>（先頭に <code>0x</code> を付ける）。</li>
        </ol>
        <div class="callout callout-ok">
          <strong>超高速検算ワザ：</strong>最下位1bitを削って右シフトするのは、数学的には<strong>整数を2で割って切り捨てる（<code>値 >> 1</code>）</strong>のと同じ！16進数のまま <code>÷ 2</code> して検算すれば絶対にミスしません。
        </div>
      `
    },
    {
      id: 'calc-delay',
      title: '2. 伝送時間・往復伝搬遅延・最小フレームサイズ',
      badge: 'R5・R6出題 / 第1・3・4回',
      html: `
        <div class="svg-box">
          <svg viewBox="0 0 600 185" width="580" height="178">
            <text x="300" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">なぜ「往復伝搬遅延 2τ」が必要？（CSMA/CD 衝突検知のタイムチャート）</text>
            <!-- Terminals -->
            <rect x="60" y="28" width="76" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="98" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">端末 A</text>
            <rect x="440" y="28" width="76" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="478" y="44" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">端末 B</text>

            <!-- Distance arrow -->
            <line x1="145" y1="40" x2="430" y2="40" stroke="var(--svg-muted)" stroke-dasharray="4,3" stroke-width="1.2"/>
            <text x="288" y="36" text-anchor="middle" font-size="11" fill="var(--svg-muted)">ケーブル総延長 L（片道伝搬時間 τ）</text>

            <!-- Timelines -->
            <line x1="98" y1="52" x2="98" y2="174" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <line x1="478" y1="52" x2="478" y2="174" stroke="var(--svg-stroke)" stroke-width="1.8"/>

            <!-- Signal A -> B -->
            <line x1="98" y1="68" x2="470" y2="112" stroke="var(--svg-accent)" stroke-width="2.5"/>
            <text x="290" y="82" text-anchor="middle" font-size="11" fill="var(--svg-accent)" font-weight="600">① Aが送信開始（片道 τ でBへ到達）</text>

            <!-- Collision at B -->
            <circle cx="478" cy="112" r="7" fill="var(--err-bg)" stroke="var(--svg-danger)" stroke-width="2"/>
            <text x="492" y="116" font-size="11" font-weight="700" fill="var(--svg-danger)">衝突！</text>

            <!-- Jam signal B -> A -->
            <line x1="470" y1="115" x2="104" y2="158" stroke="var(--svg-danger)" stroke-width="2.5" stroke-dasharray="5,3"/>
            <text x="290" y="148" text-anchor="middle" font-size="11" fill="var(--svg-danger)" font-weight="600">② 衝突検知信号が戻る（さらに片道 τ）</text>

            <!-- 2 tau bracket -->
            <line x1="72" y1="68" x2="72" y2="158" stroke="var(--svg-accent)" stroke-width="2"/>
            <line x1="66" y1="68" x2="78" y2="68" stroke="var(--svg-accent)" stroke-width="2"/>
            <line x1="66" y1="158" x2="78" y2="158" stroke="var(--svg-accent)" stroke-width="2"/>
            <text x="62" y="110" text-anchor="end" font-size="12" font-weight="700" fill="var(--svg-accent)">往復 2τ</text>
            <text x="62" y="125" text-anchor="end" font-size="10" fill="var(--svg-muted)">この間ずっと</text>
            <text x="62" y="138" text-anchor="end" font-size="10" fill="var(--svg-muted)">送信継続！</text>
          </svg>
        </div>
        <h4>絶対に覚える基本公式</h4>
        <div class="formula-box">① 伝送時間 [s] = データ量 [bit] ÷ 伝送速度 [bit/s]
   ※ データが byte 表記のときは必ず「× 8」して bit に直す！

② 往復伝搬遅延時間 2τ [s] = (ケーブル総延長 [m] × 2) × 信号速度 [s/m]
   ※ 「往復」なのでケーブル長を必ず ×2 する！（片道と間違えやすい）

③ 最小フレームサイズ [bit] = 伝送速度 [bit/s] × 往復伝搬遅延時間 [s]
   最小フレームサイズ [byte] = 最小フレームサイズ [bit] ÷ 8</div>
        <h4>単位換算テーブル（指数ミス防止）</h4>
        <div class="table-wrap">
          <table class="data-table compact">
            <thead><tr><th>大単位</th><th>倍率</th><th>小単位</th><th>倍率</th></tr></thead>
            <tbody>
              <tr><td>k（キロ）</td><td><code>10³</code></td><td>m（ミリ）</td><td><code>10⁻³</code></td></tr>
              <tr><td>M（メガ）</td><td><code>10⁶</code></td><td>μ（マイクロ）</td><td><code>10⁻⁶</code></td></tr>
              <tr><td>G（ギガ）</td><td><code>10⁹</code></td><td>n（ナノ）</td><td><code>10⁻⁹</code></td></tr>
            </tbody>
          </table>
        </div>
        <div class="formula-box">【例：R5 問2(4)】ケーブル 2.5km、信号速度 10ns/m、伝送速度 16Mbps
・往復距離 = 2.5km × 2 = 5.0km = 5000m
・往復伝搬遅延 = 5000m × 10ns/m = 50,000ns = 50μs
・最小パケットサイズ = 16×10⁶ [bit/s] × 50×10⁻⁶ [s] = 800 bit = 100 byte</div>
      `
    },
    {
      id: 'calc-ip',
      title: '3. IPv4 クラス判定・CIDRサブネット計算・IPv6省略',
      badge: 'R5・R6・R7 全年出題',
      html: `
        <div class="svg-box">
          <svg viewBox="0 0 620 150" width="600" height="145">
            <text x="12" y="18" font-size="12" font-weight="700" fill="var(--svg-accent)">IPv4（32bit）の構造とCIDR「/n」のイメージ</text>
            <!-- CIDR bar -->
            <rect x="12" y="28" width="420" height="32" rx="5" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.8"/>
            <text x="222" y="49" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-accent)">ネットワーク部（プレフィックス長 n bit）</text>
            <rect x="436" y="28" width="172" height="32" rx="5" fill="var(--ok-bg)" stroke="var(--ok-border)" stroke-width="1.8"/>
            <text x="522" y="49" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--svg-stroke)">ホスト部 (32 - n) bit</text>

            <!-- Example /26 blocks -->
            <text x="12" y="84" font-size="12" font-weight="700" fill="var(--svg-stroke)">例：203.0.113.20 /26（ホスト部 32-26 = 6bit → 1ブロック 2⁶ = 64個ずつ4分割！）</text>
            <rect x="12" y="94" width="144" height="44" rx="5" fill="var(--ok-bg)" stroke="var(--svg-accent)" stroke-width="2"/>
            <text x="84" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">.0 〜 .63（該当！）</text>
            <text x="84" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-accent)">NW=.0 / BC=.63</text>

            <rect x="164" y="94" width="144" height="44" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.3"/>
            <text x="236" y="112" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">.64 〜 .127</text>
            <text x="236" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">NW=.64 / BC=.127</text>

            <rect x="316" y="94" width="144" height="44" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.3"/>
            <text x="388" y="112" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">.128 〜 .191</text>
            <text x="388" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">NW=.128 / BC=.191</text>

            <rect x="468" y="94" width="140" height="44" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.3"/>
            <text x="538" y="112" text-anchor="middle" font-size="11.5" fill="var(--svg-muted)">.192 〜 .255</text>
            <text x="538" y="129" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">NW=.192 / BC=.255</text>
          </svg>
        </div>
        <h4>① クラス判定（第1オクテットの値だけで即決！）</h4>
        <div class="table-wrap">
          <table class="data-table compact">
            <thead><tr><th>クラス</th><th>先頭ビット</th><th>第1オクテット</th><th>デフォルトマスク</th></tr></thead>
            <tbody>
              <tr><td><strong>クラスA</strong></td><td><code>0...</code></td><td><strong>0 〜 127</strong></td><td>/8 (255.0.0.0)</td></tr>
              <tr><td><strong>クラスB</strong></td><td><code>10...</code></td><td><strong>128 〜 191</strong></td><td>/16 (255.255.0.0)</td></tr>
              <tr><td><strong>クラスC</strong></td><td><code>110...</code></td><td><strong>192 〜 223</strong></td><td>/24 (255.255.255.0)</td></tr>
              <tr><td><strong>クラスD</strong></td><td><code>1110...</code></td><td><strong>224 〜 239</strong></td><td>マルチキャスト</td></tr>
            </tbody>
          </table>
        </div>
        <h4>② CIDR（/n）からホスト数・NWアドレス・ブロードキャストを求める</h4>
        <div class="formula-box">・ホスト部のビット数 h = 32 - n
・アドレス総数 = 2ʰ 個
・ホストとして使用可能なアドレス数 = 2ʰ - 2 個
  （※ NWアドレス[全0] と ブロードキャストアドレス[全1] の2個を除く！）

【例：R7 問4(3)B】 192.168.0.0/23
・h = 32 - 23 = 9 bit → 使用可能ホスト数 = 2⁹ - 2 = 512 - 2 = 510個（○！）</div>
        <h4>③ IPv6 省略ルールの鉄則</h4>
        <ul class="step-list">
          <li>各ブロック（16bit＝4桁）の<strong>先頭の0</strong>は省略できる（<code>0db8 → db8</code>、<code>0000 → 0</code>）。</li>
          <li>全て0のブロックが連続する箇所は <code>::</code> に省略できるが、<strong>アドレス全体で1回のみ</strong>！（2回以上 <code>::</code> を使うと誤り）。</li>
        </ul>
      `
    },
    {
      id: 'calc-stp',
      title: '4. スパニングツリー（STP）構築手順（毎年必出！）',
      badge: 'R5・R6・R7 全年出題',
      html: `
        <div class="callout callout-warn">
          <strong>超重要（この講義独自のコスト計算ルール）：</strong><br>
          第5回スライド p.33「インタフェースを通過するごとに加算」に従い、<strong>ルートブリッジの出口ポートも含め、通過するすべてのポートのコストを合計</strong>します！
        </div>
        <div class="svg-box">
          <svg viewBox="0 0 640 185" width="620" height="180">
            <text x="160" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">① コストの足し方（通過する全ポートを加算！）</text>
            <!-- Mini topology showing port cost addition -->
            <rect x="20" y="42" width="76" height="44" rx="6" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="2"/>
            <text x="58" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR1(ルート)</text>
            <text x="82" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">10</text>
            <line x1="96" y1="64" x2="148" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
            <!-- LAN2 vertical -->
            <line x1="148" y1="30" x2="148" y2="155" stroke="var(--svg-accent)" stroke-width="3"/>
            <text x="148" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">LAN2</text>

            <!-- BR2 -->
            <line x1="148" y1="64" x2="195" y2="64" stroke="var(--svg-stroke)" stroke-width="2"/>
            <rect x="195" y="42" width="90" height="44" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="240" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR2</text>
            <text x="210" y="79" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">10</text>
            <text x="270" y="79" text-anchor="middle" font-size="11" fill="var(--svg-muted)">30</text>
            <text x="240" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">10 + 10 = 20 (RP)</text>

            <!-- BR3 -->
            <line x1="148" y1="132" x2="195" y2="132" stroke="var(--svg-stroke)" stroke-width="2"/>
            <rect x="195" y="110" width="90" height="44" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="240" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">BR3</text>
            <text x="210" y="147" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-danger)">20</text>
            <text x="270" y="147" text-anchor="middle" font-size="11" fill="var(--svg-muted)">10</text>
            <text x="240" y="170" text-anchor="middle" font-size="11" fill="var(--svg-muted)">10 + 20 = 30 (RP)</text>

            <!-- Divider -->
            <line x1="330" y1="15" x2="330" y2="175" stroke="var(--border-strong)" stroke-dasharray="4,4"/>

            <!-- Step 2: Representative & Block -->
            <text x="485" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">② 代表ブリッジ決定と不要ポートのブロック</text>
            <rect x="355" y="42" width="76" height="40" rx="6" fill="var(--ok-bg)" stroke="var(--ok-border)" stroke-width="1.8"/>
            <text x="393" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">BR2 (20)</text>
            <text x="393" y="75" text-anchor="middle" font-size="10" fill="var(--svg-accent)">LAN3代表!</text>

            <rect x="355" y="114" width="76" height="40" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="393" y="138" text-anchor="middle" font-size="11.5" fill="var(--svg-stroke)">BR3 (30)</text>

            <line x1="431" y1="62" x2="500" y2="62" stroke="var(--svg-accent)" stroke-width="2.5"/>
            <text x="466" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="var(--svg-accent)">指定ポート</text>

            <line x1="431" y1="134" x2="500" y2="134" stroke="var(--svg-danger)" stroke-width="2" stroke-dasharray="4,3"/>
            <text x="466" y="139" text-anchor="middle" font-size="16" font-weight="700" fill="var(--svg-danger)">×</text>
            <text x="466" y="155" text-anchor="middle" font-size="10" fill="var(--svg-danger)">ブロック</text>

            <line x1="500" y1="35" x2="500" y2="160" stroke="var(--svg-accent)" stroke-width="3"/>
            <text x="510" y="100" font-size="12" font-weight="700" fill="var(--svg-accent)">LAN3</text>
            <text x="510" y="118" font-size="10.5" fill="var(--svg-muted)">BR2の方がコスト小</text>
            <text x="510" y="132" font-size="10.5" fill="var(--svg-muted)">(20 &lt; 30) なので</text>
            <text x="510" y="146" font-size="10.5" fill="var(--svg-muted)">BR3側を遮断！</text>
          </svg>
        </div>
        <ol class="step-list">
          <li><strong>ルートブリッジ決定</strong>：指定されたブリッジ（指定がなければプライオリティ値が最小、同値ならMAC最小）。ルートに接続するLANの代表はルート自身。</li>
          <li><strong>各ブリッジのルートポート（RP）決定</strong>：ルートに近いLANから順に、<strong>通過する全ポートのコストを足し上げ</strong>、最小コストのポートをRPに決定。</li>
          <li><strong>各LANの代表ブリッジ決定</strong>：そのLANに接続するブリッジのうち、<strong>RPコストが最小のブリッジ</strong>を代表にし、そのポートを指定ポートにする。</li>
          <li><strong>不要ポートをブロックし木構造を描く</strong>：RPと指定ポート以外を切断。ルートを最上段にして、各LAN・ブリッジ・端末（X, Y等）を漏れなく描く！</li>
        </ol>
      `
    },
    {
      id: 'calc-rip',
      title: '5. RIP 障害時のルーティングテーブル変化 ＆ Poisoned Reverse',
      badge: 'R6出題 / 第7回',
      html: `
        <div class="svg-box">
          <svg viewBox="0 0 640 165" width="620" height="160">
            <text x="155" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-danger)">通常RIP（ループ・遅い収束が発生）</text>
            <rect x="20" y="52" width="54" height="30" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <text x="47" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#5</text>
            <rect x="130" y="52" width="54" height="30" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <text x="157" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#6</text>
            <rect x="240" y="52" width="58" height="30" rx="14" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
            <text x="269" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">宛先NW</text>

            <line x1="74" y1="67" x2="130" y2="67" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="184" y1="67" x2="240" y2="67" stroke="var(--svg-danger)" stroke-width="2" stroke-dasharray="4,3"/>
            <text x="212" y="73" text-anchor="middle" font-size="18" font-weight="700" fill="var(--svg-danger)">×</text>

            <path d="M55,90 Q102,118 148,90" fill="none" stroke="var(--svg-danger)" stroke-width="1.8"/>
            <text x="102" y="122" text-anchor="middle" font-size="10.5" fill="var(--svg-danger)">#5「さっき距離1で行けたよ！」</text>
            <text x="155" y="142" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">→ #6が勘違いして#5経由(距離2)に更新</text>
            <text x="155" y="156" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">→ 互いに距離を増やし合う(無限カウント)</text>

            <line x1="320" y1="12" x2="320" y2="158" stroke="var(--border-strong)" stroke-dasharray="4,4"/>

            <text x="480" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">Poisoned Reverse（即座にループ防止！）</text>
            <rect x="345" y="52" width="54" height="30" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <text x="372" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#5</text>
            <rect x="455" y="52" width="54" height="30" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.6"/>
            <text x="482" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#6</text>
            <rect x="565" y="52" width="58" height="30" rx="14" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.6"/>
            <text x="594" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">宛先NW</text>

            <line x1="399" y1="67" x2="455" y2="67" stroke="var(--svg-stroke)" stroke-width="2"/>
            <line x1="509" y1="67" x2="565" y2="67" stroke="var(--svg-danger)" stroke-width="2" stroke-dasharray="4,3"/>
            <text x="537" y="73" text-anchor="middle" font-size="18" font-weight="700" fill="var(--svg-danger)">×</text>

            <path d="M380,90 Q427,118 473,90" fill="none" stroke="var(--svg-accent)" stroke-width="2"/>
            <text x="427" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--svg-accent)">#5「君(#6)経由だから距離 u(16) で返す！」</text>
            <text x="480" y="142" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">→ #6は#5を頼らずすぐ別経路を探せる</text>
            <text x="480" y="156" text-anchor="middle" font-size="10.5" fill="var(--svg-muted)">→ 収束が劇的に速くなる！</text>
          </svg>
        </div>
        <h4>表を埋めるルール（通常RIP）</h4>
        <ol class="step-list">
          <li><strong>障害発生直後</strong>：ダウンしたリンク経由で宛先へ行っていたルータのみ Metric を <code>u</code>、Next hop を <code>-</code> にする。</li>
          <li><strong>1回目・2回目・3回目…（同時更新！）</strong>：
            <ul>
              <li>必ず<strong>1つ左の列（直前ステップ）</strong>の値だけを見て計算する（同じ列の新しい値は使わない！）。</li>
              <li>各隣接ルータの値 ＋ リンクのMetric（通常+1、指定があればNWのMetric）を比較し、最小の経路を採用。</li>
            </ul>
          </li>
        </ol>
      `
    },
    {
      id: 'calc-ospf',
      title: '6. OSPF ダイクストラ法（SPT構築）＆ LSA Type-1',
      badge: 'R6・R7出題 / 第7回',
      html: `
        <div class="svg-box">
          <svg viewBox="0 0 640 160" width="620" height="155">
            <!-- Left: Graph -->
            <text x="105" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">① 元のネットワーク図</text>
            <rect x="20" y="34" width="44" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.8"/>
            <text x="42" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#1</text>
            <rect x="140" y="34" width="44" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="162" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#4</text>
            <rect x="20" y="114" width="44" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="42" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#2</text>
            <rect x="140" y="114" width="44" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="162" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#5</text>

            <line x1="64" y1="46" x2="140" y2="46" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="102" y="41" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">3</text>
            <line x1="42" y1="58" x2="42" y2="114" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="31" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">1</text>
            <line x1="64" y1="126" x2="140" y2="126" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="102" y="143" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">1</text>
            <line x1="162" y1="58" x2="162" y2="114" stroke="var(--svg-stroke)" stroke-width="1.8"/>
            <text x="174" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--svg-accent)">1</text>

            <!-- Arrow 1 -->
            <text x="212" y="88" text-anchor="middle" font-size="18" fill="var(--svg-muted)">→</text>

            <!-- Center: Candidate List -->
            <text x="325" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">② 候補リスト(CL)で最小を選ぶ</text>
            <rect x="236" y="30" width="180" height="114" rx="7" fill="var(--svg-node)" stroke="var(--border-strong)" stroke-width="1.4"/>
            <text x="246" y="50" font-size="11" fill="var(--svg-stroke)">1) #1確定 → CL: #2(1), #4(3)</text>
            <text x="246" y="70" font-size="11" fill="var(--svg-stroke)">2) 最小#2確定 → #5(1+1=2)追加</text>
            <text x="246" y="90" font-size="11" fill="var(--svg-stroke)">3) 最小#5確定 → #4(2+1=3)</text>
            <text x="246" y="110" font-size="11" fill="var(--svg-accent)" font-weight="700">※ より小さい値なら上書き！</text>
            <text x="246" y="130" font-size="11" fill="var(--svg-stroke)">4) #4確定 → 全ノード完了</text>

            <!-- Arrow 2 -->
            <text x="442" y="88" text-anchor="middle" font-size="18" fill="var(--svg-muted)">→</text>

            <!-- Right: SPT & LSA -->
            <text x="540" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-accent)">③ 完成SPT（辺コストも記入）</text>
            <rect x="518" y="30" width="44" height="24" rx="5" fill="var(--accent-soft)" stroke="var(--svg-accent)" stroke-width="1.8"/>
            <text x="540" y="46" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#1</text>

            <line x1="528" y1="54" x2="492" y2="78" stroke="var(--svg-stroke)" stroke-width="2"/>
            <text x="502" y="68" font-size="11" font-weight="700" fill="var(--svg-accent)">1</text>
            <line x1="552" y1="54" x2="588" y2="78" stroke="var(--svg-stroke)" stroke-width="2"/>
            <text x="578" y="68" font-size="11" font-weight="700" fill="var(--svg-accent)">3</text>

            <rect x="470" y="78" width="44" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="492" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#2</text>
            <rect x="566" y="78" width="44" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="588" y="94" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#4</text>

            <line x1="492" y1="102" x2="492" y2="124" stroke="var(--svg-stroke)" stroke-width="2"/>
            <text x="502" y="118" font-size="11" font-weight="700" fill="var(--svg-accent)">1</text>
            <rect x="470" y="124" width="44" height="24" rx="5" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.5"/>
            <text x="492" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--svg-stroke)">#5</text>
          </svg>
        </div>
        <h4>SPT（最短パス木）の作り方（候補リストCL法）</h4>
        <ol class="step-list">
          <li><strong>初期化</strong>：起点ルータ（例：#1）をSPTに追加（距離0）。候補リスト（CL）は空。</li>
          <li><strong>候補リスト更新</strong>：いま確定したノードから直接つながる未確定ノードWについて <code>ルートからの累積コスト</code> を計算。CLになければ追加、既にあって今回の方が小さければ上書き。</li>
          <li><strong>SPTへ確定追加</strong>：CLの中で<strong>累積コスト最小のノード</strong>を1つ選び、SPTに確定追加してCLから削除。②に戻る。</li>
          <li><strong>重要チェック</strong>：木構造の枝に<strong>リンク単体のコスト</strong>を必ず記入する！（R6で書き忘れ・書き間違いで減点あり）</li>
        </ol>
        <h4>LSA Type-1 の書き方（超簡単・得点源！）</h4>
        <p>対象ルータ（<code>LSID</code>）から<strong>同じネットワーク（楕円）で直接つながっている隣接ルータ</strong>（ダウンしたリンクは除く）をすべて挙げ、<code>Link ID</code>（隣接ルータ番号）と <code>Metric</code>（そのネットワークのコスト）を表に書くだけ！</p>
      `
    }
  ],

  descriptiveList: [
    {
      id: 'd1',
      tag: 'R5 1(3)A / 第1回',
      q: 'コンピュータネットワークの通信では回線交換方式があまり利用されない理由を、回線交換方式の特性とともに説明せよ。',
      keywords: ['回線を占有', 'バースト的', 'データサイズが様々', '効率が悪い（無駄）'],
      answer: '回線交換方式は通信に先立って通信路を設定し通信中は常に<span class="cloze">回線を占有</span>するため、データが流れていない時間も帯域が無駄になる。コンピュータネットワークの通信はデータ発生が<span class="cloze">バースト的（断続的）</span>で<span class="cloze">データサイズも様々</span>なため、回線交換方式では<span class="cloze">利用効率が悪く</span>適していない。'
    },
    {
      id: 'd2',
      tag: 'R7 1(4)A / 第1回',
      q: 'パケット交換方式の特徴について、利点・欠点と併せて説明せよ。',
      keywords: ['分割', '蓄積して転送', '伝送路を共有', '耐障害性', '遅延・パケットロス'],
      answer: 'データを小分け（パケット）に<span class="cloze">分割</span>し、中継装置で一旦<span class="cloze">蓄積してから転送</span>する方式である。利点は、複数の通信で1つの<span class="cloze">伝送路を共有</span>でき効率が良いことや、障害時に迂回でき<span class="cloze">耐障害性が高い</span>ことである。欠点は、中継器での蓄積による<span class="cloze">遅延</span>や、混雑時に<span class="cloze">パケットロス</span>が発生する可能性があることである。'
    },
    {
      id: 'd3',
      tag: 'R6 1(3)A / 第1回',
      q: 'コンピュータネットワークの目的を具体的に説明せよ。',
      keywords: ['資源の共有', 'データ・ファイル', 'プログラム・計算能力', '情報共有'],
      answer: '複数のコンピュータを通信技術で接続し、<span class="cloze">データやファイル</span>、<span class="cloze">プログラム</span>、プリンタや<span class="cloze">計算能力</span>といった<span class="cloze">計算機資源を共有</span>することを目的としている。近年は電子メールやSNSなどの<span class="cloze">情報共有</span>にも広く利用されている。'
    },
    {
      id: 'd4',
      tag: 'R6 1(3)B / 第2回',
      q: 'プロトコル階層化の利点と欠点をそれぞれ説明せよ。',
      keywords: ['独立性', '拡張性', '設計が容易', 'オーバーヘッド（ヘッダ・処理時間）'],
      answer: '利点は、通信機能を階層ごとに分けることで<span class="cloze">設計が容易</span>になり、各階層の<span class="cloze">独立性</span>や<span class="cloze">拡張性</span>が高まること（一部を変更しても他層に影響しない）。欠点は、階層ごとに<span class="cloze">ヘッダ付与</span>や処理が必要となり、データ量の増大や処理時間増加といった<span class="cloze">オーバーヘッド</span>が生じることである。'
    },
    {
      id: 'd5',
      tag: 'R6 1(3)C / 第2回',
      q: '通信のルール（プロトコル）として定めるべき要素を2つ以上挙げ、具体的に説明せよ。',
      keywords: ['フォーマット', 'プロシージャ', 'アドレス', 'エラー処理'],
      answer: '①<span class="cloze">フォーマット</span>：データやヘッダの<span class="cloze">形式・構造</span>（情報転送単位の書式）を定める規則。②<span class="cloze">プロシージャ</span>：通信の開始・応答・終了やエラー時の再送など、<span class="cloze">処理の手順</span>を定める規則。（その他、宛先を特定する<span class="cloze">アドレス体系</span>や混雑制御なども該当）'
    },
    {
      id: 'd6',
      tag: 'R7 1(4)B / 第2回',
      q: 'コンピュータ通信における「カプセル化」とは何か、具体例と併せて説明せよ。',
      keywords: ['上位層のPDU', 'ヘッダを付与', '下位層のデータ部', 'IPパケット→Ethernetフレーム'],
      answer: '<span class="cloze">上位層のプロトコルから受け取ったPDU</span>の先頭に、その階層固有の制御情報（<span class="cloze">ヘッダ</span>）を付与し、<span class="cloze">下位層のデータ部</span>として取り込む処理のこと。具体例として、<span class="cloze">TCPセグメントにIPヘッダを付けてIPパケット</span>とし、さらに<span class="cloze">EthernetヘッダとFCSを付けてフレーム</span>にする処理がある。'
    },
    {
      id: 'd7',
      tag: 'R7 1(4)C / 第2回',
      q: 'インターネットにつながらない場合、OSI参照モデルのどの階層から原因を調べるべきか、理由とともに答えよ。',
      keywords: ['物理層（下位層）から順に上位層へ', '下位層が動かないと上位層も動かない', '原因の切り分け'],
      answer: '第1層の<span class="cloze">物理層（下位層）から順に上位層</span>へ向かって調べるべきである。上位層の通信は<span class="cloze">下位層が正常に機能することを前提</span>としているため、ケーブル断線やリンク切れなどの物理層・データリンク層の異常を先に確認することで、効率的に<span class="cloze">障害箇所を切り分け</span>られる。'
    },
    {
      id: 'd8',
      tag: 'R5 1(3)B / 第2回',
      q: '通信における誤りの訂正では誤り訂正符号よりも再送が主流である。その理由を説明せよ。',
      keywords: ['冗長ビット（オーバーヘッド）', '伝送効率の低下', '誤り率が低い', '必要時のみ再送'],
      answer: '誤り訂正符号は誤りの位置まで特定して修正するために多くの<span class="cloze">冗長ビット</span>を常に付加する必要があり、平常時の<span class="cloze">伝送効率が大きく低下</span>する。現代のネットワークは伝送路の品質が高く<span class="cloze">誤り発生率が低い</span>ため、誤り検出のみ行い<span class="cloze">エラー時だけ再送</span>する方が全体の効率が良いからである。'
    },
    {
      id: 'd9',
      tag: 'R5 1(3)C / 第2回',
      q: 'コネクションレス型通信の利点と欠点を説明せよ。',
      keywords: ['確立手続き不要・高速', '1対N（ブロードキャスト/マルチキャスト）', '信頼性がない・到達保証なし'],
      answer: '利点は、通信前の<span class="cloze">コネクション確立手続きが不要</span>なため遅延が少なく<span class="cloze">高速</span>に送信でき、<span class="cloze">1対N通信（ブロードキャスト・マルチキャスト）</span>にも対応できることである。欠点は、確認応答や再送制御を行わないため、データの<span class="cloze">到達保証や順序保証がなく信頼性が低い</span>ことである。'
    },
    {
      id: 'd10',
      tag: 'R7 2(2) / 第3回',
      q: 'A/D変換における「標本化」「量子化」「符号化」の3つの処理について説明せよ。',
      keywords: ['一定時間間隔で採取（標本化定理：2倍以上）', '端数を丸めて離散値化（量子化雑音）', '2進数（0/1）に変換'],
      answer: '①<span class="cloze">標本化（サンプリング）</span>：連続的なアナログ信号から<span class="cloze">一定の時間間隔で瞬間の値（標本値）を採取</span>する処理（標本化周波数は最高周波数の<span class="cloze">2倍以上</span>が必要）。②<span class="cloze">量子化</span>：採取した標本値の<span class="cloze">端数を四捨五入等で丸め、離散的な近似値</span>にする処理（誤差は<span class="cloze">量子化雑音</span>）。③<span class="cloze">符号化</span>：量子化した値を<span class="cloze">2進数（0/1のビット列）に変換</span>する処理。'
    },
    {
      id: 'd11',
      tag: 'R7 2(3)A / 第3回',
      q: 'コンピュータネットワークにおいてディジタル信号が使われる理由を、アナログ信号と比較して具体的に説明せよ。',
      keywords: ['減衰・ひずみ・雑音', '閾値', '元の信号を容易に復元・修復できる'],
      answer: '伝送中に<span class="cloze">減衰・ひずみ・雑音</span>によって信号が劣化した場合、アナログ信号は連続値であるため元の波形を正確に再現することが困難である。一方、ディジタル信号は<span class="cloze">0と1の離散値</span>であるため、一定の<span class="cloze">閾値</span>を設けることで劣化しても<span class="cloze">元の信号を比較的容易に修復・復元できる</span>という利点がある。'
    },
    {
      id: 'd12',
      tag: 'R7 2(3)B / 第3回',
      q: 'インターネット通信で生じる遅延の中で、「処理時間遅延」と「伝搬時間遅延」があまり問題視されていない理由をそれぞれ説明せよ。',
      keywords: ['処理遅延：極めて短い', '伝搬遅延：物理的制約（光速）で技術的に短縮できない'],
      answer: '処理時間遅延は端末や中継装置での処理にかかる時間だが、他の遅延要因に比べて<span class="cloze">極めて短い</span>ため現実では問題になりにくい。伝搬時間遅延は信号が伝送路を伝わる時間であり、<span class="cloze">光速などの物理的制約</span>で決まるため<span class="cloze">技術的工夫によって短縮できるものではない</span>からである（衛星通信等を除く）。'
    },
    {
      id: 'd13',
      tag: 'R7 2(3)C / 第3回',
      q: 'QAMとはどのような方式か、APSKとの違いと併せて説明せよ。',
      keywords: ['多値変調', 'ASKとPSKの組み合わせ', 'APSKの一種', '格子状に対応付け'],
      answer: 'APSKは<span class="cloze">振幅偏移変調（ASK）と位相偏移変調（PSK）を組み合わせた</span>多値変調方式であり、QAM（直交振幅変調）は<span class="cloze">APSKの一種</span>である。一般的なAPSKが同心円状に信号点を配置するのに対し、QAMはビット列を<span class="cloze">格子状</span>に対応付ける点が異なり、信号点数を増やすことで<span class="cloze">1シンボルあたりの伝送情報量</span>を増やせる。'
    },
    {
      id: 'd14',
      tag: 'R5 2(3)A・R6 2(3)A / 第4回',
      q: 'LANの目的・特徴を具体的に説明せよ（「高速」「拡張性」などのキーワードを用いて）。',
      keywords: ['資源共有', '高速かつ安全な通信', '拡張性（システムを止めずに増設）'],
      answer: 'LANは<span class="cloze">一つの組織が一つの構内</span>で使うネットワークであり、①<span class="cloze">計算機資源の共有</span>、②計算機間通信に最適化した<span class="cloze">高速かつ安全な通信</span>（アクセス管理によるセキュリティ確保）、③<span class="cloze">システムを止めずに端末を増設できる高い拡張性</span>、を目的・特徴としている。'
    },
    {
      id: 'd15',
      tag: 'R5 2(3)B / 第4回',
      q: 'イーサネットにおいて最小パケットサイズ（最小フレームサイズ）が定められている理由を説明せよ。',
      keywords: ['CSMA/CD', '衝突検知信号', '往復伝搬遅延時間', '送信完了前に検知するため'],
      answer: '<span class="cloze">CSMA/CD</span>では、送信端末がフレームを<span class="cloze">送信し終える前に衝突検知信号が戻ってこない</span>と衝突に気づかず再送できない。そのため、伝送路の最大<span class="cloze">往復伝搬遅延時間</span>以上にわたって送信を継続できるよう、最小フレームサイズ（標準<span class="cloze">64バイト</span>）が定められている。'
    },
    {
      id: 'd16',
      tag: 'R6 2(3)B / 第4回',
      q: 'CSMA/CAの仕組みを、「時間」「回避」のキーワードを使って説明せよ。',
      keywords: ['キャリアセンス', 'ランダムな時間待つ', '衝突を回避'],
      answer: '無線LANで用いられる媒体アクセス制御方式であり、フレーム送信前に<span class="cloze">キャリアセンス</span>で周囲の電波状況を確認し、空きを確認した後もすぐには送信せず<span class="cloze">ランダムな時間だけ待って</span>から送信を開始することで、複数端末の同時送信による<span class="cloze">衝突を回避</span>する仕組みである。'
    },
    {
      id: 'd17',
      tag: 'R5 2(3)C / 第4回',
      q: '無線通信の留意点について1つ挙げ、その対策と併せて説明せよ。',
      keywords: ['盗聴・改ざん→暗号化・認証', '隠れ端末問題→RTS/CTS'],
      answer: '【セキュリティ面】無線通信は空間に電波を飛ばすため第三者による<span class="cloze">盗聴や改ざん</span>・不正アクセスのリスクがある。対策として通信の<span class="cloze">暗号化（WPA2/WPA3）や認証</span>を行う必要がある。【通信品質面】互いに電波が届かない端末同士が同時送信する<span class="cloze">隠れ端末問題</span>があり、対策として<span class="cloze">RTS/CTS制御</span>を用いる。'
    },
    {
      id: 'd18',
      tag: 'R6 2(3)C / 第5回',
      q: 'LANの大規模化・広域化によって生じる問題を、具体的な解決策とともに説明せよ。',
      keywords: ['大規模化：トラヒック増加・レスポンス悪化→セグメント分離（ブリッジ/ルータ）', '広域化：伝搬遅延・電力低下→光ファイバ・セグメント分離'],
      answer: '大規模化では接続端末増加に伴う<span class="cloze">トラヒック増大によりレスポンスが悪化</span>する問題が生じるため、ブリッジやルータで<span class="cloze">セグメントを分離</span>しトラヒックを分散させる。広域化では伝搬による<span class="cloze">信号の電力低下や往復伝搬遅延・最小フレーム長増大</span>が生じるため、基幹に<span class="cloze">光ファイバ</span>を用いたりセグメント分離を行ったりして解決する。'
    },
    {
      id: 'd19',
      tag: 'R6 3(3)A・B / 第6回',
      q: 'IPの役割と、IPがコネクションレス型である理由（および信頼性が必要な場合の対応）を説明せよ。',
      keywords: ['異なるネットワーク間のエンドツーエンド転送', 'シンプル・高速・網の負荷軽減', '上位層（TCP）で信頼性を確保'],
      answer: 'IPは異なるネットワーク間をルータで中継し、目的のノードまでパケットを届ける（<span class="cloze">エンドツーエンド通信</span>）役割を持つ。ネットワーク層では処理を<span class="cloze">単純・高速</span>に保ち多様な通信に対応するため<span class="cloze">コネクションレス型（ベストエフォート）</span>を採用しており、信頼性が必要な場合は上位の<span class="cloze">トランスポート層（TCP）</span>で再送や順序制御を行う。'
    },
    {
      id: 'd20',
      tag: 'R6 3(3)C / 第6回',
      q: 'IPアドレスのクラスについて、分類手法とビット列の観点から説明せよ。',
      keywords: ['32ビット', '先頭ビット列（0 / 10 / 110 / 1110）', 'ネットワーク部とホスト部のビット数'],
      answer: 'IPv4アドレス（<span class="cloze">32bit</span>）は<span class="cloze">ネットワーク部とホスト部</span>で構成され、<span class="cloze">先頭ビット列</span>によりクラス分類される。クラスAは先頭「<span class="cloze">0</span>」（NW部8bit/ホスト部24bit）、クラスBは先頭「<span class="cloze">10</span>」（NW部16bit/ホスト部16bit）、クラスCは先頭「<span class="cloze">110</span>」（NW部24bit/ホスト部8bit）、クラスDは先頭「<span class="cloze">1110</span>」（マルチキャスト用）である。'
    },
    {
      id: 'd21',
      tag: 'R7 4(4)A / 第6回',
      q: 'IPアドレス枯渇問題について、原因と解決策をそれぞれ具体的に説明せよ。',
      keywords: ['IPv4は32bit（約43億個）', 'インターネット普及・IoT増加', 'IPv6（128bit）', 'CIDR', 'プライベートIP＋NAT/NAPT'],
      answer: '原因は、IPv4のアドレス長が<span class="cloze">32ビット（約43億通り）</span>に限られているにもかかわらず、インターネットの世界的普及や<span class="cloze">IoT端末の急増</span>により割り当て可能なグローバルIPが不足したことである。解決策として、アドレス長を<span class="cloze">128ビット</span>に拡張した<span class="cloze">IPv6</span>の導入、クラスを廃し柔軟に割り当てる<span class="cloze">CIDR</span>、組織内でプライベートIPを用い<span class="cloze">NAT/NAPT</span>で変換する技術が用いられる。'
    },
    {
      id: 'd22',
      tag: 'R7 4(4)B / 第7回',
      q: 'RIPの利点と欠点を説明せよ。',
      keywords: ['単純で実装しやすい', '最大15ホップ（大規模不可）', '収束が遅い・無限カウント', '帯域を考慮しない・ループしやすい'],
      answer: '利点は、ホップ数に基づく距離ベクトル型で<span class="cloze">アルゴリズムが単純なため実装・設定が容易</span>であること。欠点は、<span class="cloze">最大15ホップ</span>の制限があり大規模ネットワークに使えないこと、障害時の<span class="cloze">収束が遅く無限へのカウントやルーティングループ</span>が起きやすいこと、<span class="cloze">リンクの帯域（速度）を考慮できない</span>ことである。'
    },
    {
      id: 'd23',
      tag: 'R7 4(4)C / 第7回',
      q: 'MPLSとは何か、利点と併せて説明せよ。',
      keywords: ['Multi-Protocol Label Switching', 'ラベル付与', 'ハードウェアによる高速転送', '経路制御（トラフィックエンジニアリング）'],
      answer: 'MPLS（Multi-Protocol Label Switching）とは、ネットワーク入口でパケットに短い識別子（<span class="cloze">ラベル</span>）を付与し、ルータ（LSR）がそのラベルのみを参照して転送し出口で削除する技術である。利点は、<span class="cloze">ハードウェアによる高速転送</span>が可能な点と、柔軟な<span class="cloze">経路制御（トラフィックエンジニアリング）</span>を実現できる点である。'
    }
  ]
};
