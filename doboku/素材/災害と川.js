// 国の公開資料とページ単位で照合。2026年12月26日。
// 災害3項目は国交省研修資料の比較例。危険判定や避難判断の基準として用いない。
// 施設は計画編・設計編の参照箇所に限定。共通仕様書第6編・第8編の施工条件は契約の適用版を別途確認。
window.riverGuideItems = [
  {
    "id": "slide",
    "name": "地すべり",
    "group": "災害",
    "fact": "地すべりでは、斜面の広い範囲がまとまって下へすべります。比較表には、傾きが緩い斜面でゆっくり動く例が示されています。",
    "point": "がけ崩れと比べるときは、動く範囲と速さに注目します。比較表の地すべりの例では、広い斜面が時間をかけて動きます。",
    "url": "https://www.mlit.go.jp/river/bousai/main/saigai/jouhou/jieisuibou/pdf/e-learning.pdf#page=11",
    "page": "国交省『要配慮者利用施設における避難確保に関する研修資料』令和4年3月　災害の種類（土砂災害） 比較表「地すべり」 ／ 冊子10頁・PDF 11頁",
    "latest": "https://www.mlit.go.jp/river/bousai/main/saigai/jouhou/jieisuibou/bousai-gensai-suibou02.html"
  },
  {
    "id": "cliff",
    "name": "がけ崩れ",
    "group": "災害",
    "fact": "急な斜面の土砂が、ほんの一瞬で崩れ落ちる現象です。比較表では「急傾斜地の崩壊」とも呼んでいます。",
    "point": "斜面の傾きと崩れる速さに注目。比較表の地すべりはゆっくり動き、がけ崩れは急な斜面で一気に起こります。",
    "url": "https://www.mlit.go.jp/river/bousai/main/saigai/jouhou/jieisuibou/pdf/e-learning.pdf#page=11",
    "page": "国交省『要配慮者利用施設における避難確保に関する研修資料』令和4年3月　災害の種類（土砂災害） 比較表「がけ崩れ（急傾斜地の崩壊）」 ／ 冊子10頁・PDF 11頁",
    "latest": "https://www.mlit.go.jp/river/bousai/main/saigai/jouhou/jieisuibou/bousai-gensai-suibou02.html"
  },
  {
    "id": "debris",
    "name": "土石流",
    "group": "災害",
    "fact": "大雨で崩れた土砂が水と混ざり、激しい勢いで流れ下る現象です。",
    "point": "比較表で、土砂が水と一緒に流れ下る様子を追ってください。がけ崩れは急斜面が崩れる様子、土石流は崩れた土砂が流れる様子に注目します。",
    "url": "https://www.mlit.go.jp/river/bousai/main/saigai/jouhou/jieisuibou/pdf/e-learning.pdf#page=11",
    "page": "国交省『要配慮者利用施設における避難確保に関する研修資料』令和4年3月　災害の種類（土砂災害） 比較表「土石流」 ／ 冊子10頁・PDF 11頁",
    "latest": "https://www.mlit.go.jp/river/bousai/main/saigai/jouhou/jieisuibou/bousai-gensai-suibou02.html"
  },
  {
    "id": "sabodam",
    "name": "砂防堰堤",
    "group": "砂防",
    "fact": "砂防堰堤（さぼうえんてい）のうち、土砂の流出を抑えるタイプは、上流側に土砂をためて下流へ流れる量を抑えます。",
    "point": "たまった土砂で、さらに土砂を受け入れる余地が減ります。この働きを計画に見込む場合は、土砂を取り除くなどして機能を回復する必要があります。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/keikaku/pdf/keikaku_shisetsu_all_2025.pdf#page=94",
    "page": "国交省『河川砂防技術基準 計画編（施設配置等計画編）』令和7年8月統合版 第3-2章 第2節 2.2.4（1）砂防堰堤（流送制御） ／ 冊子88頁・PDF 94頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/keikaku/"
  },
  {
    "id": "stream",
    "name": "渓流保全工",
    "group": "砂防",
    "fact": "渓流保全工（けいりゅうほぜんこう）は、沢の岸が崩れたり削られたりするのを防ぎます。上流から下流への傾きを調整し、沢の底も守ります。",
    "point": "沢の幅が広い所や狭い所など、自然の地形をどう生かすかがポイントです。必要な所に、沢の底を安定させる床固工や、岸を守る護岸工などを組み合わせます。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/keikaku/pdf/keikaku_shisetsu_all_2025.pdf#page=92",
    "page": "国交省『河川砂防技術基準 計画編（施設配置等計画編）』令和7年8月統合版 第3-2章 第2節 2.2.3（4）渓流保全工 ／ 冊子86頁・PDF 92頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/keikaku/"
  },
  {
    "id": "sluice",
    "name": "水門",
    "group": "河川",
    "fact": "水門（すいもん）は、堤防の一部を切って川や水路が通るところに設け、堤防の役割も果たす施設です。",
    "point": "堰と似た外観でも、堤防の役割を持つかが見分ける鍵です。河口で高潮が川をさかのぼるのを防ぐ防潮水門がその一例です。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=244",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第9節 9.1.1 水門の適用範囲 ／ 冊子233頁・PDF 244頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  },
  {
    "id": "pipeGate",
    "name": "樋門",
    "group": "河川",
    "fact": "樋門（ひもん）は、堤防の中に「函渠（かんきょ）」と呼ぶ水の通り道を設ける構造です。",
    "point": "堤防の断面で、水路が堤防の中を通るのか、堤防を分断して設けられているのかを確認します。この節では樋管（ひかん）も樋門に含みます。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=200",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第8節 8.1.1 樋門の適用範囲 ／ 冊子189頁・PDF 200頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  },
  {
    "id": "weir",
    "name": "堰",
    "group": "河川",
    "fact": "堰（せき）は川を横切って水位を調節する施設です。農業用水などを取り入れたり、海水が川をさかのぼるのを防いだりします。",
    "point": "ゲートで水位を調節できるものは「可動堰」、調節できないものは「固定堰」です。取水や分流など、設置の目的も確認しましょう。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=140",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第7節 7.1.1 堰の適用範囲 ／ 冊子129頁・PDF 140頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  },
  {
    "id": "pump",
    "name": "排水機場",
    "group": "河川",
    "fact": "排水機場（はいすいきじょう）は、地域にたまった水や川の水をポンプで排出する施設です。",
    "point": "ポンプへ水を導く吸水槽に注目。水の流れが乱れないよう断面の急な変化を避け、流入口の位置やポンプの配置などを検討します。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=343",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第11節 11.1、11.2.2.2 排水機場・吸水槽 ／ 冊子332頁・PDF 343頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  },
  {
    "id": "bed",
    "name": "床止め",
    "group": "河川",
    "fact": "床止め（とこどめ）は川を横切る施設です。水に削られて川底が下がるのを防ぎ、川底の高さを保ちます。",
    "point": "上下流で落差があるものは「落差工」、ないものは「帯工（おびこう）」です。この節は主に落差工を扱います。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=104",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第6節 6.1.1 床止めの適用範囲 ／ 冊子93頁・PDF 104頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  },
  {
    "id": "bank",
    "name": "護岸",
    "group": "河川",
    "fact": "護岸（ごがん）は、水の流れから堤防を守ったり、川岸が削られるのを抑えたりする施設です。",
    "point": "どこを守るための護岸かを見ます。堤防を守る場合と、ふだん水が流れる部分の岸が削られるのを抑える場合があります。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=65",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第4節 4.1.1 護岸・水制の適用範囲 ／ 冊子54頁・PDF 65頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  },
  {
    "id": "levee",
    "name": "堤防",
    "group": "河川",
    "fact": "ここでいう堤防（ていぼう）は、川の水が川の外に流れ出るのを防ぐ施設です。",
    "point": "堤防の種類と基準の適用範囲を照らし合わせます。この節は湖岸堤や高潮堤などを含み、高規格堤防は別に扱います。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=13",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第2節 2.1.1 堤防の目的と適用範囲 ／ 冊子2頁・PDF 13頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  },
  {
    "id": "fish",
    "name": "魚道",
    "group": "河川",
    "fact": "魚道（ぎょどう）は、堰があっても魚が川をさかのぼれるように設ける通り道です。",
    "point": "対象とする魚の種類や習性、魚道に使える水量、上流と下流の水位の変化を合わせて確認し、規模や構造を検討します。",
    "url": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/pdf/sekkei_all_2026.pdf#page=196",
    "page": "国交省『河川砂防技術基準 設計編』令和8年1月統合版 第1章 第7節 7.6.8 魚道、閘門、土砂吐き ／ 冊子185頁・PDF 196頁",
    "latest": "https://www.mlit.go.jp/river/shishin_guideline/gijutsu/gijutsukijunn/sekkei/"
  }
];
