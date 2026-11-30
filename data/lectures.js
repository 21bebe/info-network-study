// 第1回〜第7回 授業資料・ワークシート重要ポイントまとめ
window.LECTURES_DATA = [
  {
    id: 'lec1',
    num: '第1回',
    title: '情報ネットワーク概論',
    freq: '3大要求・交換方式・標準化団体',
    summaryBullets: [
      '情報ネットワークには <span class="cloze">セキュリティ</span>、<span class="cloze">信頼性</span>、<span class="cloze">性能</span> が求められるが、これらは <span class="cloze">トレードオフ</span> の関係にある（優先度はセキュリティ＞信頼性＞性能。低コスト化もトレードオフ）。',
      'コンピュータネットワークの目的は <span class="cloze">資源の共有</span>（データ・プログラム・計算能力など）。普及当初は単体利用（<span class="cloze">スタンドアロン</span>）が主体だった。',
      'コンピュータネットワークでは <span class="cloze">パケット交換方式</span> が主流である。',
      '通信のルールは <span class="cloze">通信プロトコル</span> と呼ばれ、主にソフトウェア（一部ハードウェア）で実現されている。',
      'インターネットの仕様は非営利団体 <span class="cloze">IETF</span> によって標準化され、<span class="cloze">RFC</span> で世界に公開されている。'
    ],
    sections: [
      {
        heading: '1. 基礎単位・構成要素・歴史',
        html: `
          <ul>
            <li><strong>単位</strong>：<code>1 byte = 8 bit</code>（10進数で0〜255）、伝送速度は <code>bps (bit/s)</code>。</li>
            <li><strong>構成要素</strong>：<span class="cloze">ノード</span>（端末・計算機）と <span class="cloze">リンク</span>（伝送路：有線/無線）。</li>
            <li><strong>歴史</strong>：1969年 <span class="cloze">ARPANET</span>（米国国防総省、4大学接続）→ 1980年代後半 <span class="cloze">NSFNET</span>（現在のインターネットの根幹）。</li>
            <li><strong>メッシュ接続のリンク数</strong>：N台の端末を相互に直接接続するには <code>N(N - 1) / 2</code> 本必要 → 交換機（スイッチ）で削減。</li>
          </ul>
        `
      },
      {
        heading: '2. 通信の形態（伝送媒体・方向・相手数・トポロジ）',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>分類</th><th>種類と特徴</th></tr></thead>
              <tbody>
                <tr><td><strong>伝送媒体</strong></td><td><strong>有線通信</strong>：敷設コストは高いが<span class="cloze">高品質</span>。<br><strong>無線通信</strong>：導入は容易だが<span class="cloze">通信品質・セキュリティ</span>が課題。</td></tr>
                <tr><td><strong>通信方向</strong></td><td><strong>片方向</strong>（一方向のみ）／<strong>半二重</strong>（交互に双方向）／<strong>全二重</strong>（同時に双方向。※多重化により伝送路1本でも実現可能！）。</td></tr>
                <tr><td><strong>通信相手</strong></td><td><span class="cloze">ユニキャスト</span>（1対1）／<span class="cloze">ブロードキャスト</span>（接続された全ホスト）／<span class="cloze">マルチキャスト</span>（特定グループ）／<span class="cloze">エニーキャスト</span>（特定複数台のいずれか1台）。</td></tr>
                <tr><td><strong>トポロジ</strong></td><td><strong>バス型</strong>（1本の媒体を共有）／<strong>リング型</strong>（輪状）／<strong>スター型</strong>（集線装置を介す・現在の主流、親機の故障に弱い）。</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '3. 回線交換方式 vs パケット交換方式（超頻出！）',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>方式</th><th>仕組み</th><th>利点</th><th>欠点</th></tr></thead>
              <tbody>
                <tr>
                  <td><strong>回線交換方式</strong><br>(Circuit Switching)</td>
                  <td>通信に先立って通信路を設定し、通信中は占有する（電話網など）。</td>
                  <td>交換機で待ち時間が発生しない。品質が一定。</td>
                  <td>通信路を<span class="cloze">占有</span>するため、データが流れていない間が無駄になる。バースト的な通信に不向き。</td>
                </tr>
                <tr>
                  <td><strong>パケット交換方式</strong><br>(Packet Switching)</td>
                  <td>データを分割し、中継器（ルータ）で一旦<span class="cloze">蓄積</span>してから<span class="cloze">転送（配送）</span>する（蓄積交換方式の一種）。</td>
                  <td>複数の通信で伝送路を<span class="cloze">共有</span>可能。障害時に迂回でき耐障害性が高い。</td>
                  <td>ルータで一旦蓄積される分、<span class="cloze">遅延</span>やパケットロスが発生する。</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '4. インターネット・通信の標準化団体',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>組織名</th><th>役割</th></tr></thead>
              <tbody>
                <tr><td><span class="cloze">IETF</span></td><td>インターネットの技術仕様を作成・標準化する非営利団体。仕様は <span class="cloze">RFC</span> で公開。</td></tr>
                <tr><td><span class="cloze">ICANN</span></td><td>DNS運用、IPアドレス・AS番号の割り当てなどインターネット運用を支える非営利団体。</td></tr>
                <tr><td><span class="cloze">IEEE</span></td><td>電気・電子・情報工学の国際学会。LAN技術（Ethernet: 802.3、無線LAN: 802.11 等）を標準化。</td></tr>
                <tr><td><span class="cloze">ITU-T</span></td><td>国際電気通信連合の部門。通信技術の標準化、電波の分配。</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ]
  },
  {
    id: 'lec2',
    num: '第2回',
    title: '通信プロトコル',
    freq: '階層化・OSI/TCP-IP・パリティチェック',
    summaryBullets: [
      '通信プロトコルは <span class="cloze">独立性</span> や <span class="cloze">拡張性</span> を高めるため階層化されているが、ヘッダ付与などの <span class="cloze">オーバーヘッド</span> がある。',
      '通信プロトコルの2大要素は、形式を定める <span class="cloze">フォーマット</span> と手順を定める <span class="cloze">プロシージャ</span>。',
      'エンティティの識別子を <span class="cloze">アドレス</span> と呼び、唯一性（ユニーク）が必要。',
      '通信前に論理的通信路を確立する方法を <span class="cloze">コネクション型</span>、確立しない方法を <span class="cloze">コネクションレス型</span> という。',
      'エラー回復は主に <span class="cloze">再送</span>。受信側能力に合わせる制御は <span class="cloze">フロー制御</span>、網全体のパンク防止は <span class="cloze">輻輳制御</span>。'
    ],
    sections: [
      {
        heading: '1. カプセル化とPDU（Protocol Data Unit）',
        html: `
          <ul>
            <li><strong>カプセル化</strong>：上位層のPDUに<span class="cloze">ヘッダ</span>（先頭）やトレーラ（末尾）を付与し、下位層のデータ部として取り込むこと。送信時は<strong>上位層→下位層</strong>の順にヘッダを付与。</li>
            <li><strong>各層のPDU名称</strong>：Ethernet＝<span class="cloze">フレーム</span>、IP＝<span class="cloze">パケット</span>、TCP＝<span class="cloze">セグメント</span>、UDP＝<span class="cloze">データグラム</span>。</li>
          </ul>
        `
      },
      {
        heading: '2. OSI参照モデル（7層）と TCP/IPモデル（4層）',
        html: `
          <div class="callout callout-warn">
            <strong>頻出ひっかけ：</strong>OSI参照モデルは<strong>7層</strong>、インターネットのTCP/IPモデルは<strong>4層</strong>！また「ワイングラスモデル」により、真ん中の層（IP・TCP/UDP）のプロトコルが極端に少なく、上位層・下位層は多い。
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>OSI 7層</th><th>TCP/IP 4層</th><th>主な役割・代表プロトコル</th></tr></thead>
              <tbody>
                <tr><td>7. アプリケーション層<br>6. プレゼンテーション層<br>5. セッション層</td><td>4. <span class="cloze">アプリケーション層</span></td><td>プログラム間の通信規則、表現形式（暗号化・圧縮）、同期点。<br>HTTP, DNS, DHCP, SMTP, FTP, SSH など</td></tr>
                <tr><td>4. <span class="cloze">トランスポート層</span></td><td>3. <span class="cloze">トランスポート層</span></td><td>プログラム同士の通信、信頼性・再送・混雑緩和。<br>TCP, UDP</td></tr>
                <tr><td>3. <span class="cloze">ネットワーク層</span></td><td>2. <span class="cloze">ネットワーク層</span></td><td>異なるネットワーク間の通信、ルーティング（ベストエフォート）。<br>IP (IPv4/IPv6), ICMP</td></tr>
                <tr><td>2. <span class="cloze">データリンク層</span><br>1. <span class="cloze">物理層</span></td><td>1. <span class="cloze">ネットワークインターフェース層</span></td><td>2層：LAN内通信・衝突検知/回避（Ethernet, HDLC, Wi-Fi）<br>1層：電気/光信号・ケーブル・変調・符号化</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '3. 通信モデル・アドレス・エラー・制御',
        html: `
          <ul>
            <li><strong>C/S型 vs P2P型</strong>：インターネットでは役割固定の<span class="cloze">クライアント・サーバ型</span>が多い。対等な通信は P2P。</li>
            <li><strong>アドレスの階層性</strong>：階層型＝<span class="cloze">IPアドレス</span>（探しやすい）、フラット型＝<span class="cloze">MACアドレス</span>。</li>
            <li><strong>エラー検出 vs 訂正</strong>：<span class="cloze">パリティチェック</span>や<span class="cloze">CRC</span>は<strong>誤り検出のみ</strong>（訂正はできない！）。1bit誤りは検出できるが、偶数個同時誤り（<span class="cloze">バースト誤り</span>）はパリティでは検出不可。</li>
            <li><strong>フロー制御 vs 輻輳制御</strong>：
              <ul>
                <li><span class="cloze">フロー制御</span>：受信側の受け入れ能力に合わせて送信量を制限（例：<span class="cloze">ウィンドウ制御</span>＝確認応答ACKなしに一定フレーム数まで連続送信可能）。</li>
                <li><span class="cloze">輻輳制御</span>：ネットワーク全体がパンクしないようにデータ受け入れを制限。</li>
              </ul>
            </li>
          </ul>
        `
      }
    ]
  },
  {
    id: 'lec3',
    num: '第3回',
    title: 'ディジタル通信技術',
    freq: 'R7大問2で新出！A/D変換・変調・多重化',
    summaryBullets: [
      '連続的に変化する信号を <span class="cloze">アナログ信号</span>（音声・電波など）、離散的かつ数値的な信号を <span class="cloze">ディジタル信号</span> という。',
      'ディジタル信号が広く使われる理由は、減衰・ひずみ・雑音で劣化しても <span class="cloze">閾値</span> により元の0/1を容易に修復できるため。',
      '<span class="cloze">A/D変換</span> は ①<span class="cloze">標本化</span> ②<span class="cloze">量子化</span> ③<span class="cloze">符号化</span> の3つの処理で行う。',
      '搬送波（通常は <span class="cloze">正弦波</span>）に変化を与えて情報を載せることを <span class="cloze">変調</span> という。',
      '<span class="cloze">多重化</span> 技術により、1つの伝送路を複数の信号・ユーザで共有して同時に利用できる。'
    ],
    sections: [
      {
        heading: '1. 信号の劣化と4種類の遅延',
        html: `
          <ul>
            <li><strong>劣化の3要因</strong>：<span class="cloze">減衰</span>（強度低下）、<span class="cloze">ひずみ</span>（波形のゆがみ）、<span class="cloze">雑音</span>（別信号の混入）。</li>
            <li><strong>遅延の4要因</strong>：
              <ul>
                <li><span class="cloze">処理時間（処理遅延）</span>：端末・中継装置での処理時間。極めて短いため<strong>問題視されにくい</strong>。</li>
                <li><span class="cloze">伝送時間（伝送遅延）</span>：データを伝送路に送り出す時間（<code>データ量[bit] ÷ 伝送速度[bps]</code>）。</li>
                <li><span class="cloze">待ち時間（キューイング遅延）</span>：混雑（輻輳）により中継装置で待たされる時間。</li>
                <li><span class="cloze">伝搬時間（伝搬遅延）</span>：信号が伝送路を伝わる時間（光速 <code>3.0×10⁵ km/s</code>、ケーブル <code>2.0×10⁵ km/s</code>）。物理的制約で短縮できないため<strong>技術課題としては問題視されにくい</strong>（衛星通信は例外）。</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        heading: '2. A/D変換の3ステップ（R7作図・記述問題！）',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>処理</th><th>内容・重要用語</th></tr></thead>
              <tbody>
                <tr><td>① <span class="cloze">標本化</span> (Sampling)</td><td>アナログ信号の瞬間の値（標本値）を一定の時間間隔（標本化周期）で採取する。<br><strong>標本化定理</strong>：標本化周波数は元の信号の最高周波数の <span class="cloze">2倍以上</span> にすれば復元可能。</td></tr>
                <tr><td>② <span class="cloze">量子化</span> (Quantization)</td><td>標本値の端数を四捨五入・切り捨て等で離散的な近似値に丸める。失われた正確さを <span class="cloze">量子化雑音</span> という。</td></tr>
                <tr><td>③ <span class="cloze">符号化</span> (Coding)</td><td>量子化した値を2進数などの数値（0/1ビット列）に変換する。情報源符号化・通信路符号化・伝送符号化がある。</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '3. 伝送方式・変調方式',
        html: `
          <ul>
            <li><strong>ベースバンド伝送</strong>：0/1ビット列を伝送路のHigh/Low（電圧高低・発光/非発光）に変換して送信。有線LAN・光通信。</li>
            <li><strong>ブロードバンド伝送（キャリア伝送）</strong>：あらかじめ流れている<span class="cloze">搬送波（正弦波）</span>を変調して情報を載せる。無線LAN・移動通信。</li>
            <li><strong>アナログ変調</strong>：AM（振幅：雑音に弱い）、FM（周波数：高音質・到達距離短）、PM（位相：高品質・回路複雑）。</li>
            <li><strong>ディジタル変調</strong>：ASK（振幅）、FSK（周波数）、PSK（位相）。</li>
            <li><strong>多値変調</strong>：1シンボルで複数ビットを送信。
              <ul>
                <li><strong>BPSK</strong>（1bit/シンボル）→ <strong>QPSK</strong>（2bit/シンボル：4位相）。</li>
                <li><span class="cloze">APSK</span>：ASKとPSKを組み合わせた変調方式。</li>
                <li><span class="cloze">QAM</span>：APSKの一種で、信号点を<span class="cloze">格子状</span>に対応付けた方式（16-QAM, 64-QAMなど）。</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        heading: '4. 多重化技術と多元接続（R7出題！）',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>方式</th><th>仕組み・用途</th></tr></thead>
              <tbody>
                <tr><td><span class="cloze">FDM / FDMA</span>（周波数分割）</td><td>周波数を複数に分割して同時伝送。アナログ移動通信・自動車電話。</td></tr>
                <tr><td><span class="cloze">TDM / TDMA</span>（時分割）</td><td>時間的に区切り（<span class="cloze">タイムスロット</span>）を分けてアクセス。ディジタル音声通話・データ通信。</td></tr>
                <tr><td><span class="cloze">CDM / CDMA</span>（符号分割）</td><td>異なる識別符号（<span class="cloze">拡散符号</span>）を掛け合わせ同一帯域で同時伝送。3G移動通信。</td></tr>
                <tr><td><span class="cloze">WDM</span>（波長分割）</td><td>1本の光ファイバに波長の異なる複数の光信号を多重化。コアネットワーク。</td></tr>
                <tr><td><span class="cloze">OFDM / OFDMA</span>（直交周波数分割）</td><td>隣接するサブキャリアの位相を <span class="cloze">直交</span> させて分割送信。現代の無線通信（Wi-Fi, 4G/5G）の主流。</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ]
  },
  {
    id: 'lec4',
    num: '第4回',
    title: 'LANの基礎',
    freq: 'Ethernet・ARP・CSMA/CD&CA・VLAN',
    summaryBullets: [
      '<span class="cloze">LAN</span> とは、一つの組織が一つの構内で使うためのネットワークである。目的は「資源共有」「高速かつ安全な通信」「拡張性」。',
      '有線LANの代表規格は <span class="cloze">Ethernet</span>（ネットワークインターフェース層、初期は3Mbps→10BASE5で10Mbps）で、媒体アクセス制御として <span class="cloze">CSMA/CD</span> を採用した。',
      '無線LANは <span class="cloze">IEEE 802.11</span> として標準化され、媒体アクセス制御として <span class="cloze">CSMA/CA</span> を採用している。',
      '物理的な接続に関係なくネットワークを論理的に分割・仮想化する技術を <span class="cloze">VLAN</span> という。'
    ],
    sections: [
      {
        heading: '1. ネットワーク規模・伝送媒体',
        html: `
          <ul>
            <li><strong>規模の分類</strong>：<span class="cloze">PAN</span>（個人・〜10m：Bluetooth / ZigBee）＜ <strong>LAN</strong>（〜1km：Wi-Fi/Ethernet）＜ <strong>MAN</strong>（〜100km：WiMAX）＜ <strong>WAN</strong>（広域）。</li>
            <li><strong>伝送媒体3種</strong>：
              <ul>
                <li><strong>同軸ケーブル</strong>：初期のEthernet（バス型）。</li>
                <li><span class="cloze">ツイストペアケーブル</span>（より対線）：信号線同士が互いに<strong>磁界を打ち消し合い</strong>ノイズに強い。</li>
                <li><strong>光ファイバケーブル</strong>：遠隔地へ高速通信可能だが、接続が難しく専門知識・機器が必要。</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        heading: '2. Ethernet・MACアドレス・ARP',
        html: `
          <ul>
            <li><strong>Ethernet</strong>：DIX規格（Ethernet II、現在の主流）と IEEE 802.3規格。末尾に誤り検知用 <span class="cloze">FCS</span> がある。</li>
            <li><strong>MACアドレス</strong>：LAN内の通信識別子（48bit）。工場出荷時にNICのROMに格納。上位3バイトはベンダー固有の <span class="cloze">OUI</span>。</li>
            <li><span class="cloze">ARP</span>（Address Resolution Protocol）：<strong>IPアドレスからMACアドレスを得る</strong>（アドレス解決）プロトコル。
              <ul>
                <li>ARP要求：<strong>ブロードキャスト</strong>で問い合わせ → ARP応答：該当端末が<strong>ユニキャスト</strong>で返答。</li>
                <li>結果はARPテーブルに保存され、一定時間で削除（<strong>エージアウト</strong>）。</li>
              </ul>
            </li>
          </ul>
        `
      },
      {
        heading: '3. 媒体アクセス制御（CSMA/CD・トークン・CSMA/CA）',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>方式</th><th>対象</th><th>仕組みとポイント</th></tr></thead>
              <tbody>
                <tr><td><span class="cloze">CSMA/CD</span><br>(衝突検知)</td><td>有線LAN<br>(Ethernet)</td><td>キャリアセンス後送信。衝突を<strong>検知</strong>したら衝突検知信号を送り、ランダム時間待って再送。往復伝搬遅延時間以上にわたり送信継続するため<strong>最小フレームサイズ（標準64byte）</strong>が必要。</td></tr>
                <tr><td><span class="cloze">トークンパッシング</span><br>(IEEE 802.5)</td><td>リング型 / バス型</td><td>トークン（送信権）を周回させ、捕捉して送信。<strong>一周して戻ってきたら</strong>フリーに戻してリリース。衝突しない。</td></tr>
                <tr><td><span class="cloze">CSMA/CA</span><br>(衝突回避)</td><td>無線LAN<br>(IEEE 802.11)</td><td>キャリアセンス後、送信前に<strong>ランダム時間待って</strong>衝突を<strong>回避</strong>する。</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout callout-info">
            <strong>隠れ端末問題とRTS/CTS</strong>：互いに電波が届かない端末同士が同時にAPへ送信して衝突する現象。対策として送信前に <span class="cloze">RTS</span>（送信要求）をAPへ送り、APが <span class="cloze">CTS</span>（送信許可）を返すことで周囲の端末に送信保留させる。
          </div>
        `
      },
      {
        heading: '4. VLANの種類（R7出題！）',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>VLAN方式</th><th>特徴</th></tr></thead>
              <tbody>
                <tr><td><strong>ポートベースVLAN</strong></td><td>スイッチの物理ポート番号ごとにVLANを割り当て。</td></tr>
                <tr><td><strong>MACベースVLAN</strong></td><td>送信元MACアドレスでVLAN判定。物理ポートを変えても設定維持。</td></tr>
                <tr><td><span class="cloze">タグVLAN</span> (IEEE 802.1Q)</td><td>フレームにVLANタグを付与し、複数スイッチをまたぐ構成に対応（トランクポート）。</td></tr>
                <tr><td><strong>プライベートVLAN</strong></td><td>同一VLAN内のブロードキャストドメインをさらに分割（ホテル・マンション）。</td></tr>
                <tr><td><strong>マルチプルVLAN</strong></td><td>複数VLANから特定機器へのアクセスを許可しつつ端末間は遮断。</td></tr>
                <tr><td><span class="cloze">ユーザベースVLAN</span>（認証VLAN）</td><td><span class="cloze">IEEE 802.1X</span> 認証を利用し、接続時に認証したユーザごとにVLANを割り当て！</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ]
  },
  {
    id: 'lec5',
    num: '第5回',
    title: 'LANの相互接続技術',
    freq: '接続機器比較・転送方式・STP構築（毎年出題！）',
    summaryBullets: [
      '物理層（第1層）で接続する機器を <span class="cloze">リピータ</span>、データリンク層（第2層）で接続する機器を <span class="cloze">ブリッジ</span> と呼ぶ。',
      '第2層接続の問題点として、ブロードキャストフレームが大量発生・増殖する <span class="cloze">ブロードキャストストーム</span> がある。',
      '複雑なネットワークでのループ形成を防ぐため、<span class="cloze">スパニングツリープロトコル (STP)</span> を用いて論理的な <span class="cloze">木構造</span> を構築する。',
      '複数の物理リンクを束ねて1つの論理リンクとして扱う技術を <span class="cloze">リンクアグリゲーション</span>、自動制御プロトコルを <span class="cloze">LACP</span>（IEEE 802.3ad）という。'
    ],
    sections: [
      {
        heading: '1. 大規模化 vs 広域化の課題（R6/R7出題！）',
        html: `
          <ul>
            <li><strong>メトカーフの法則</strong>：ネットワークの価値は接続ノード数の<strong>2乗</strong>に比例。</li>
            <li><strong>大規模化の課題</strong>：接続台数上限・<span class="cloze">トラヒック増加によるレスポンス悪化</span> → <strong>セグメント分離</strong>（ブリッジ/ルータ）で解決。</li>
            <li><strong>広域化の課題</strong>：ケーブル長上限・<span class="cloze">往復伝搬遅延・最小パケットサイズ増大・伝搬による電力低下/ノイズ</span> → <strong>光ファイバ</strong>やセグメント分離で解決。</li>
          </ul>
        `
      },
      {
        heading: '2. LAN間接続機器の比較（R5/R6/R7すべて出題！）',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>機器</th><th>階層</th><th>主な機能・特徴</th></tr></thead>
              <tbody>
                <tr><td><span class="cloze">リピータ</span></td><td>第1層（物理層）</td><td>減衰した信号を物理的に増幅して距離延長。論理的処理なし。1つのLANのまま。</td></tr>
                <tr><td><span class="cloze">ブリッジ</span> / スイッチングハブ</td><td>第2層（データリンク層）</td><td><span class="cloze">MACアドレス</span>を学習（FDB）しフレームを中継。ブロードキャストが全体に波及する恐れあり。高機能版（スイッチ）はVLAN・ポートミラーリング機能を持つ。</td></tr>
                <tr><td><span class="cloze">ルータ</span></td><td>第3層（ネットワーク層）</td><td><span class="cloze">IPアドレス</span>でルーティング。異なるネットワーク（WAN・インターネット）と接続するために必須。</td></tr>
                <tr><td><span class="cloze">ゲートウェイ</span></td><td>第4層以上</td><td>データ中継＋<span class="cloze">データ変換</span>。プロトコルが異なるネットワーク同士を接続可能。ソフトウェア制御で性能は低め。</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '3. ブリッジの転送方式（ストア＆フォワード vs カットスルー）',
        html: `
          <ul>
            <li><strong>ブリッジの3動作</strong>：①フィルタリング（FDB照合）→ ②フォワーディング（転送）→ ③学習（<strong>送信元</strong>MACアドレスと受信ポートを登録）。</li>
            <li><span class="cloze">ストア＆フォワード</span>（現在の主流）：フレームを一度格納し<strong>FCSでエラーチェック</strong>→壊れたフレームを<strong>破棄できる</strong>。1フレーム分の遅延が発生。</li>
            <li><span class="cloze">カットスルー</span>：宛先と送信元だけ見てすぐ転送→高速だが、壊れたフレームも拡散してしまう。</li>
          </ul>
        `
      },
      {
        heading: '4. スパニングツリープロトコル（STP / RSTP）',
        html: `
          <ul>
            <li><strong>STP</strong>：BPDUを交換し、ループのない論理的な木構造を構築。変化時の復旧に時間がかかる。</li>
            <li><strong>RSTP</strong>（Rapid STP）：リアルタイム情報交換により高速復旧が可能（現在の主流）。</li>
            <li><strong>構築7手順</strong>：①通信一時ロック → ②BPDU交換 → ③<span class="cloze">ルートブリッジ</span>決定（プライオリティ値が最小、同値ならMAC最小）→ ④<span class="cloze">ルートポート</span>決定（ルートまでのコスト最小）→ ⑤<span class="cloze">代表ブリッジ</span>決定（各LANで最小コスト）→ ⑥<span class="cloze">指定ポート</span>決定 → ⑦不要ポートをブロック。</li>
          </ul>
        `
      }
    ]
  },
  {
    id: 'lec6',
    num: '第6回',
    title: 'インターネットプロトコル',
    freq: 'IPv4/IPv6・CIDR・NAT/NAPT・SDN/MPLS',
    summaryBullets: [
      'インターネットは非営利団体により標準化された <span class="cloze">オープン</span> な規格であり、<span class="cloze">分散制御</span>・<span class="cloze">協調運用</span> を主体とする。',
      'IPはOSI参照モデルの <span class="cloze">第3層（ネットワーク層）</span> に相当し、エンドツーエンド通信を実現する。',
      'IPは <span class="cloze">コネクションレス型</span> であり、信頼性がなく（<span class="cloze">パケットロス</span> を容認）、<span class="cloze">ベストエフォート</span> である。',
      'IPv4アドレスは <span class="cloze">32ビット</span>（約43億通り）で、<span class="cloze">ネットワーク部</span> と <span class="cloze">ホスト部</span> に分けられる。機器の <span class="cloze">NIC</span> に割り当てられる論理識別子。',
      'IPのルーティングでは、ルーティングテーブルに目的ネットワークと <span class="cloze">ネクストホップ</span>（転送先ルータのIPアドレス）を記録する。'
    ],
    sections: [
      {
        heading: '1. IPv4クラスフルアドレスとCIDR',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>クラス</th><th>先頭ビット</th><th>第1オクテット範囲</th><th>NW部 / ホスト部</th><th>プライベートIP範囲</th></tr></thead>
              <tbody>
                <tr><td><strong>クラスA</strong></td><td><code>0</code></td><td>0 〜 127</td><td>8bit(識別1+7) / 24bit</td><td><code>10.0.0.0〜10.255.255.255</code></td></tr>
                <tr><td><strong>クラスB</strong></td><td><code>10</code></td><td>128 〜 191</td><td>16bit(識別2+14) / 16bit</td><td><code>172.16.0.0〜172.31.255.255</code></td></tr>
                <tr><td><strong>クラスC</strong></td><td><code>110</code></td><td>192 〜 223</td><td>24bit(識別3+21) / 8bit</td><td><code>192.168.0.0〜192.168.255.255</code></td></tr>
                <tr><td><strong>クラスD</strong></td><td><code>1110</code></td><td>224 〜 239</td><td>マルチキャスト用</td><td>—</td></tr>
              </tbody>
            </table>
          </div>
          <ul>
            <li><strong>ネットワークアドレス</strong>：ホスト部がすべて <code>0</code>。<strong>ブロードキャストアドレス</strong>：ホスト部がすべて <code>1</code>。</li>
            <li><strong>CIDR / サブネットマスク</strong>：クラス概念を撤廃し、<code>/24</code> や <code>255.255.255.0</code> で境界を自由に指定。</li>
            <li><strong>IPv6</strong>：<span class="cloze">128ビット</span>（コロン区切り16進数）。IPv4と<strong>互換性なし</strong>。各フィールド先頭の0は省略可、連続する0フィールドは <code>::</code> に省略可（<strong>1回のみ</strong>）。</li>
            <li><strong>自動割り当て</strong>：IPv4は主に <span class="cloze">DHCP</span> サーバ、IPv6はDHCPまたは <span class="cloze">NDP</span>（MACアドレスから自動生成）。</li>
          </ul>
        `
      },
      {
        heading: '2. アドレス変換技術・SDN・MPLS・ICMP',
        html: `
          <ul>
            <li><span class="cloze">NAT</span>：プライベートIPとグローバルIPを1対1で変換（静的NAT／動的NAT）。</li>
            <li><span class="cloze">NAPT（IPマスカレード）</span>：IPアドレスに加え<strong>ポート番号も変換</strong>し、複数のプライベートIPで1つのグローバルIPを共有可能。</li>
            <li><strong>トンネリング</strong>：IPv6 over IPv4 / IPv4 over IPv6（他方のパケットのデータ部にカプセル化）。</li>
            <li><span class="cloze">SDN</span>（Software Defined Networking）：ソフトウェアでネットワークを<strong>集中制御</strong>（SDNコントローラ）。代表プロトコルは <span class="cloze">OpenFlow</span>。</li>
            <li><span class="cloze">MPLS</span>：パケットに<strong>ラベル</strong>を付与してハードウェアで高速転送する技術（トラフィックエンジニアリングにも利用）。</li>
            <li><span class="cloze">ICMP</span>：疎通確認・エラー通知プロトコル。<code>ping</code>（疎通・往復時間）や <code>traceroute</code>（経路調査）で利用。</li>
          </ul>
        `
      }
    ]
  },
  {
    id: 'lec7',
    num: '第7回',
    title: 'IPのルーティング',
    freq: 'RIP・OSPF(SPT/LSA)・BGP（R6/R7大問4！）',
    summaryBullets: [
      'ひとつの管理規則に従うネットワーク単位を <span class="cloze">AS（自律システム）</span> という。AS内部の経路制御を <span class="cloze">IGP</span>（RIP, OSPF）、AS間を <span class="cloze">EGP</span>（BGP）という。',
      '<span class="cloze">RIP</span> は <span class="cloze">距離ベクトル型</span>（ホップ数、最大 <span class="cloze">15ホップ</span>）。30秒ごとにブロードキャスト交換（返信はユニキャスト）。',
      '<span class="cloze">OSPF</span> は <span class="cloze">リンクステート型</span>。Helloパケット（<span class="cloze">マルチキャスト</span>）と <span class="cloze">LSA</span> で <span class="cloze">LSDB</span> を共有し、<span class="cloze">ダイクストラ法</span> で <span class="cloze">SPT</span> を構築。',
      '<span class="cloze">BGP</span> はAS間ルーティング用の <span class="cloze">パスベクトル型</span> プロトコル。信頼性重視で <span class="cloze">TCP</span> を使用。'
    ],
    sections: [
      {
        heading: '1. RIP・OSPF・BGP の徹底比較',
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>項目</th><th>RIP</th><th>OSPF</th><th>BGP</th></tr></thead>
              <tbody>
                <tr><td><strong>分類</strong></td><td>IGP（AS内部・小規模）</td><td>IGP（AS内部・大規模）</td><td>EGP（AS間）</td></tr>
                <tr><td><strong>アルゴリズム</strong></td><td><span class="cloze">距離ベクトル型</span></td><td><span class="cloze">リンクステート型</span>（ダイクストラ法）</td><td><span class="cloze">パスベクトル型</span></td></tr>
                <tr><td><strong>経路基準</strong></td><td>ホップ数（最大<strong>15</strong>、16は到達不可）</td><td>リンクのコスト（帯域など考慮）</td><td>Local Preference → AS PATH長 → ホットポテト</td></tr>
                <tr><td><strong>情報交換</strong></td><td>30秒ごと<strong>ブロードキャスト</strong>（6回未達＝180秒で削除）</td><td><strong>マルチキャスト</strong>でHello / LSA交換</td><td><strong>TCP</strong>コネクション確立してAS番号列を伝達</td></tr>
                <tr><td><strong>特徴・課題</strong></td><td>単純で実装容易。収束が遅い・無限カウント・ループ発生しやすい。</td><td>複雑だが収束が早い。全ルータが同一のLSDBを持つ。</td><td>政策的判断（管理者の優先度設定）を反映可能。</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        heading: '2. RIPの3つの改善策（超重要！）',
        html: `
          <ul>
            <li><span class="cloze">Split Horizon</span>（スプリットホライズン）：ルーティング情報を受信したインタフェースにはその情報を配信しない。</li>
            <li><span class="cloze">Poisoned Reverse</span>（ポイズンドリバース）：情報を受信したインタフェースにはメトリックを<strong>16（到達不可 u）</strong>にして配信する。</li>
            <li><span class="cloze">Triggered Update</span>（トリガードアップデート）：トポロジ変化を認識したら30秒を待たずに即座に配信する。</li>
          </ul>
        `
      },
      {
        heading: '3. OSPFの動作4ステップとLSA',
        html: `
          <ol class="step-list">
            <li><strong>Helloメッセージ交換</strong>（マルチキャスト）：隣接ルータの発見・生存確認 → 隣接テーブル作成。</li>
            <li><strong>LSDB作成</strong>：<span class="cloze">LSA</span>（Link-State Advertisement）でリンク情報を交換し、全ルータが同じLSDB（地図）を持つ。</li>
            <li><strong>SPT（最短パス木）構築</strong>：自身をルートとして<span class="cloze">ダイクストラ法</span>で最短経路木を作成。</li>
            <li><strong>ルーティングテーブル作成</strong>：SPTに基づいてNext Hopを決定。</li>
          </ol>
          <p class="muted">※ Type-1 Router-LSA には、発行ルータの <code>LSID</code> と、隣接ルータの <code>Link ID</code>・<code>Metric</code> のペアが記録される。</p>
        `
      }
    ]
  }
];
