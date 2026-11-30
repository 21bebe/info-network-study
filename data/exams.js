// R7・R6・R5 後期中間試験 過去問＆詳細解説（SVG図解付き）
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
            answer: `
              <strong>A: ○　B: ツイストペア（より対線）　C: ARP　D: CSMA/CA　E: PAN　F: ユーザベースVLAN（認証VLAN）　G: 大規模化　H: ○</strong>
            `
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
              <div class="callout callout-warn"><strong>減点注意：</strong><code>c</code>（VLAN・ポートミラーリング）は第5回スライドp.17の「ブリッジとスイッチングハブ」にあるL2スイッチ/ブリッジの機能です（ルータではない！）。</div>
            `
          },
          {
            label: '(3) スパニングツリー構築（3点）',
            prompt: `
              ブリッジBR1をルートブリッジとした際のスパニングツリーを構成せよ（各数値はポートコスト）。<br>
              ・BR1：LAN1側=5, LAN2側=10<br>
              ・BR5：LAN1側=10, LAN4側=20<br>
              ・BR3：LAN2側=20, LAN3側=10<br>
              ・BR2：LAN2側=10, LAN3側=30<br>
              ・BR4：LAN3側=5, LAN4側=15　（※端末XはLAN4に接続）
            `,
            answer: `
              <strong>コスト計算（通過する全ポートを加算）：</strong><br>
              ・<strong>LAN1代表</strong>：BR1（コスト0）　／　<strong>LAN2代表</strong>：BR1（コスト0）<br>
              ・<strong>BR5</strong>：LAN1側 <code>5 + 10 = 15</code>（ルートポート確定）<br>
              ・<strong>BR2</strong>：LAN2側 <code>10 + 10 = 20</code>（ルートポート確定）<br>
              ・<strong>BR3</strong>：LAN2側 <code>10 + 20 = 30</code>（ルートポート確定）<br>
              ・<strong>LAN3代表</strong>：BR2(20) ＜ BR3(30) より <strong>BR2</strong> が代表！<br>
              ・<strong>BR4</strong>：LAN3(BR2)経由 = <code>20 + 30 + 5 = 55</code> vs LAN4(BR5)経由 = <code>15 + 20 + 15 = 50</code> → <strong>LAN4側（50）がルートポート！</strong><br>
              ・<strong>LAN4代表</strong>：BR5(15) ＜ BR4(50) より <strong>BR5</strong> が代表！<br>
              <div class="svg-box">
                <svg viewBox="0 0 460 210" width="440" height="200">
                  <rect x="195" y="10" width="70" height="30" rx="6" fill="var(--svg-node)" stroke="var(--svg-accent)" stroke-width="2"/>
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
              以下のネットワーク（リンクコスト付き）に対してOSPFを採用する場合、ルータ#1のSPT（最短パス木）を求めよ。<br>
              ・#1-#2 (1), #1-#4 (3), #2-#3 (1), #2-#5 (4), #3-#4 (2), #4-#6 (1), #4-#7 (1), #5-#6 (3), #6-#8 (2), #7-#8 (2)
            `,
            answer: `
              <strong>ダイクストラ法の確定順：</strong><br>
              ① #1(0) → CL: #2(1), #4(3)<br>
              ② #2確定(1) → CL: #3(1+1=2), #4(3), #5(1+4=5)<br>
              ③ #3確定(2) → #3→#4は2+2=4(3より大なので更新せず) → CL: #4(3), #5(5)<br>
              ④ #4確定(3) → CL: #6(3+1=4), #7(3+1=4), #5(5)<br>
              ⑤ #6確定(4) → #6→#8(4+2=6), #6→#5(4+3=7>5) → CL: #7(4), #5(5), #8(6)<br>
              ⑥ #7確定(4) → #7→#8(4+2=6)<br>
              ⑦ #5確定(5, #2経由) → ⑧ #8確定(6, #6または#7経由)<br>
              <div class="svg-box">
                <svg viewBox="0 0 420 205" width="400" height="195">
                  <rect x="180" y="8" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-accent)" stroke-width="2"/>
                  <text x="207" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#1</text>

                  <line x1="185" y1="34" x2="115" y2="62" stroke="var(--svg-stroke)" stroke-width="2"/>
                  <text x="142" y="45" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                  <line x1="229" y1="34" x2="300" y2="62" stroke="var(--svg-stroke)" stroke-width="2"/>
                  <text x="272" y="45" font-size="11" fill="var(--svg-accent)" font-weight="700">3</text>

                  <rect x="85" y="62" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                  <text x="112" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#2</text>

                  <rect x="275" y="62" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                  <text x="302" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#4</text>

                  <line x1="98" y1="88" x2="65" y2="118" stroke="var(--svg-stroke)" stroke-width="2"/>
                  <text x="72" y="105" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                  <line x1="126" y1="88" x2="160" y2="118" stroke="var(--svg-stroke)" stroke-width="2"/>
                  <text x="150" y="105" font-size="11" fill="var(--svg-accent)" font-weight="700">4</text>

                  <rect x="38" y="118" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                  <text x="65" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#3</text>

                  <rect x="135" y="118" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                  <text x="162" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#5</text>

                  <line x1="288" y1="88" x2="255" y2="118" stroke="var(--svg-stroke)" stroke-width="2"/>
                  <text x="262" y="105" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>
                  <line x1="316" y1="88" x2="350" y2="118" stroke="var(--svg-stroke)" stroke-width="2"/>
                  <text x="340" y="105" font-size="11" fill="var(--svg-accent)" font-weight="700">1</text>

                  <rect x="228" y="118" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                  <text x="255" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#6</text>

                  <rect x="325" y="118" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                  <text x="352" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#7</text>

                  <line x1="255" y1="144" x2="255" y2="170" stroke="var(--svg-stroke)" stroke-width="2"/>
                  <text x="263" y="162" font-size="11" fill="var(--svg-accent)" font-weight="700">2</text>
                  <rect x="228" y="170" width="54" height="26" rx="6" fill="var(--svg-node)" stroke="var(--svg-stroke)" stroke-width="1.8"/>
                  <text x="255" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="var(--svg-stroke)">#8</text>
                </svg>
              </div>
              ※ #8は #6経由・#7経由どちらも総コスト6なのでどちらでも正解！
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
              ・D：RIPはホップ数で数える（#5→#2→#1→NW で2ホップ、もしくは#5→#6→#4で1ホップ等、図の接続より#5→#6(1)→#4(168.92.20.0直結)なので<strong>1ホップ</strong>！）。<br>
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
            answer: '「計算・記述」タブの記述模範解答集（d21〜d23）を参照してください！すべて満点解答を掲載しています。'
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
            answer: '「計算・記述」タブの模範解答（d3〜d5）を参照。'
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
              BR1をルートブリッジとした際のスパニングツリーを構成せよ。<br>
              ・BR1(LAN1=10, LAN2=15)、BR5(LAN1=10, LAN4=5)、BR3(LAN2=5, LAN3=10)、BR2(LAN2=10, LAN3=5)、BR4(LAN3=15, LAN4=10)。端末YはLAN3、端末XはLAN4。
            `,
            answer: `
              <strong>コスト計算：</strong><br>
              ・LAN1代表=BR1、LAN2代表=BR1<br>
              ・BR5：LAN1側 <code>10+10=20</code>（RP）<br>
              ・BR3：LAN2側 <code>15+5=20</code>（RP）<br>
              ・BR2：LAN2側 <code>15+10=25</code>（RP）<br>
              ・LAN3代表：BR3(20) ＜ BR2(25) → <strong>BR3</strong>（YはLAN3の下）<br>
              ・BR4：LAN4(BR5)経由 <code>20+5+10=35</code> vs LAN3(BR3)経由 <code>20+10+15=45</code> → <strong>LAN4側(35)がRP</strong>！<br>
              ・LAN4代表：BR5(20) → LAN4の下に BR4 と X がぶら下がる！<br>
              <strong>木構造：</strong>BR1 → (LAN1→BR5→LAN4→[BR4, X]) ／ (LAN2→[BR3→LAN3→Y, BR2])
            `
          },
          {
            label: '(3) 選択記述（3点）',
            prompt: 'A. LANの特徴（「高速」「拡張性」） / B. CSMA/CA（「時間」「回避」） / C. LANの大規模化・広域化の問題と解決策',
            answer: '「計算・記述」タブの模範解答（d14, d16, d18）を参照。'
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
            answer: '「計算・記述」タブの模範解答（d19, d20）を参照。'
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
            prompt: 'リンク（#4-#6間）に障害が発生した際の、各ルータから「168.92.60.0」へのMetricとNext hopの変化（1〜3回目）を埋めよ。（リンクコスト考慮：#1-#4=2, #1-#2=1, #2-#3=1, #2-#5=1, #3-#4=3, #3-#5=3, #5-#6=1, #6-#7=3）',
            answer: `
              <div class="table-wrap">
                <table class="data-table compact">
                  <thead><tr><th>ルータ</th><th>元</th><th>障害発生</th><th>1回目</th><th>2回目</th><th>3回目</th></tr></thead>
                  <tbody>
                    <tr><td>#1</td><td>2 / #4</td><td>2 / #4</td><td>2 / #4</td><td>2 / #4</td><td>2 / #4</td></tr>
                    <tr><td>#2</td><td>2 / #5</td><td>2 / #5</td><td><strong>2 / #5</strong></td><td><strong>3 / #1</strong></td><td><strong>3 / #1</strong></td></tr>
                    <tr><td>#3</td><td>3 / #2</td><td>3 / #2</td><td>3 / #2</td><td>3 / #2</td><td><strong>3 / #4</strong></td></tr>
                    <tr><td>#4</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td></tr>
                    <tr><td>#5</td><td>1 / #6</td><td>1 / #6</td><td><strong>3 / #2</strong></td><td><strong>3 / #2</strong></td><td><strong>4 / #2 (or #6経由更新)</strong></td></tr>
                    <tr><td>#6</td><td>0 / d</td><td>u / -</td><td><strong>2 / #5</strong></td><td><strong>4 / #5</strong></td><td><strong>3 / #7</strong></td></tr>
                    <tr><td>#7</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td><td>0 / d</td></tr>
                  </tbody>
                </table>
              </div>
              ※ 単純ホップ数ではなくリンクのコストを加算する点に注意！#6は1回目で#5(1)+リンク(1)=2を受け取るが、同時に#5も#6のuを受けて#2経由(2+1=3)になるため2回目で#6は3+1=4になり、3回目で#7(0)+リンク(3)=3に切り替わる。
            `
          },
          {
            label: '(2) OSPF：ルータ#1のSPT（×のリンクはダウン、3点）',
            prompt: '×（#4-#6間）がダウンしている状態で、ルータ#1のSPTを求めよ。',
            answer: `
              <strong>最短経路とコスト：</strong><br>
              ・#1 → #2 (1) → #3 (1+1=2)<br>
              ・#1 → #2 (1) → #5 (1+1=2) → #6 (2+1=3)<br>
              ・#1 → #4 (2) → #7 (2+3=5? ※#4-#7間の168.92.60.0コストは3なので #4-#7=3 → 総コスト5、#6-#7は3なので #1-#2-#5-#6-#7は6 → <strong>#4経由が最短！</strong>)<br>
              ※ 枝のコスト（#1-#2:1, #2-#3:1, #2-#5:1, #5-#6:1, #1-#4:2, #4-#7:3）を必ず記入すること！
            `
          },
          {
            label: '(3) ルータ#3およびルータ#5のLSA Type-1（各2点、計4点）',
            prompt: '図のネットワークにおけるルータ#3およびルータ#5のLSAを作成せよ。',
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
            answer: '「計算・記述」タブの模範解答（d1, d8, d9）を参照。'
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
            answer: '「計算・記述」タブの模範解答（d14, d15, d17）を参照。'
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
            prompt: 'BR1(LAN1=15, LAN2=5)ルート。BR5(LAN1=20, LAN4=10)、BR3(LAN2=25, LAN3=10)、BR2(LAN2=10, LAN3=20)、BR4(LAN3=15, LAN4=5)、端末XはLAN4。',
            answer: `
              ・BR5(LAN1): 15+20=35、BR2(LAN2): 5+10=15、BR3(LAN2): 5+25=30<br>
              ・LAN3代表：BR2(15) ＜ BR3(30) → <strong>BR2</strong><br>
              ・BR4：LAN3経由 15+20+15=50 vs LAN4経由 35+10+5=50（同値だがLAN4側接続で BR1→LAN1→BR5→LAN4→[BR4, X]、BR1→LAN2→[BR2→LAN3, BR3]）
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
            prompt: '20Mbps回線、片道伝搬時間5ms、セグメント1500B（データ1460B）。①UDP 1セグメント(A) ②UDP 100セグメント(C) ③TCP 1セグメント(B:ACK受信まで) ④TCP 100セグメント（ウィンドウサイズ20）のスループット',
            answer: `
              ・1セグメント伝送時間 = <code>1500×8 / (20×10⁶) = 0.6 ms</code><br>
              ・① <strong>5.6 ms</strong>（0.6 + 5）<br>
              ・② <strong>65 ms</strong>（0.6×100 + 5）<br>
              ・③ <strong>10.6 ms</strong>（0.6 + 5 + 5 ※往復伝搬時間！）<br>
              ・④ <strong>10.62 Mbps</strong>（5ウィンドウ×[0.6×20 + 10] = 110ms → <code>1460×8×100 / 0.11 = 10.618 Mbps</code>）
            `
          }
        ]
      }
    ]
  }
};
