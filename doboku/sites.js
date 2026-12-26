// 法令は関連法令への入口。各テーマの解説が直接参照した文書は source / section / url で表示。
// updated は資料の版、latest は公表機関で改訂の有無を確かめるための掲載先。
window.sites=[
  {
  "id": "mountain",
  "name": "山道・落石防護柵",
  "law": "道路法 第42条（道路の維持・修繕）",
  "lawUrl": "https://laws.e-gov.go.jp/law/327AC1000000180#Mp-At_42",
  "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
  "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=9",
  "section": "第10編 道路改良　10-1-11-5 落石防護柵工 第1・2項",
  "fact": "支柱の基礎は周囲の地盤を緩めず、滑動を防ぐように定着させます。",
  "point": "支柱基礎の定着と、初期張力を与えたワイヤロープの緩みを分けて確認します。",
  "q": "金網を設けるとき、ワイヤロープのどこに注目する？",
  "choices": [
    "初期張力を与えた後の緩み",
    "表面の色だけ"
  ],
  "explain": "第1項は支柱基礎、第2項はロープと金網の設置に関する規定です。映像は構成を示す模式図で、張力の測定結果を示していません。",
  "updated": "令和8年3月改定・契約で採用した場合に適用",
  "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
  "extra": [
    {
      "name": "第2項 ワイヤロープと金網・第3項 Ｈ鋼式の緩衝材（冊子10-10）",
      "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=10"
    },
    {
      "name": "別工種　10-1-11-4 落石防止網工の協議（冊子10-9）",
      "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=9"
    },
    {
      "name": "道路修繕　10-16-18-5 落石防護柵工の準用先（冊子10-132）",
      "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=132"
    },
    {
      "name": "砂防の斜面対策　8-3-5-8 落石防護工（冊子8-17）",
      "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941513.pdf#page=17"
    }
  ]
},
  {
    "id": "river",
    "name": "河川・護岸",
    "law": "河川法",
    "lawUrl": "https://laws.e-gov.go.jp/law/339AC0000000167",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941511.pdf#page=4",
    "section": "第6編 6-1-7-2 第1項（1）③｜遮水シートA",
    "fact": "この仕様の遮水シートAでは、止水材の重ね幅を一般部で15cm以上、端部の取付部で20cm以上とする。",
    "point": "法覆護岸の止水材。図面上で端部の取付部と一般部を区別する。",
    "q": "この仕様のシートAで、端部の取付部の重ね幅が18cmだった。規定を満たす？",
    "choices": [
      "満たさない。端部の取付部は20cm以上",
      "満たす。どの位置でも15cm以上"
    ],
    "explain": "15cmという値を端部の取付部には適用できない。対象はこの条項の遮水シートAの止水材に限られる。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": []
  },
  {
    "id": "dam",
    "name": "ダム工事",
    "law": "河川法",
    "lawUrl": "https://laws.e-gov.go.jp/law/339AC0000000167",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941514.pdf#page=6",
    "section": "第9編 9-1-4-8 第1・2項｜コンクリートダムの打継目",
    "fact": "コンクリートダムの打込み前に、受注者は打継目の処理と清掃、型枠、鉄筋、埋設物の設置について監督職員の確認を受ける。",
    "point": "次の打込みで覆われる打継目、鉄筋と埋設物の位置。",
    "q": "埋設物の設置はどの時点で監督職員の確認を受ける？",
    "choices": [
      "コンクリートの打込みに先立って",
      "次の層を打ち終えた後にまとめて"
    ],
    "explain": "受注者は、打込みブロックの工程計画を事前に作成して施工計画書に記載する。打込み前には第2項の各事項について監督職員の確認を受ける。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": []
  },
  {
    "id": "city",
    "name": "都市計画",
    "law": "都市計画法",
    "lawUrl": "https://laws.e-gov.go.jp/law/343AC0000000100",
    "source": "国土交通省 関東地方整備局『都市施設』",
    "url": "https://www.ktr.mlit.go.jp/city_park/chiiki/city_park_chiiki00000012.html",
    "section": "都市計画法第11条第1項｜都市施設の種類",
    "fact": "道路や公園、下水道などは都市計画に定めることができる。対象に挙がる種類の施設が、全て自動的に都市計画決定されるわけではない。",
    "point": "地図の道路と公園。「都市施設に当たるか」と「都市計画に定めたか」を分ける。",
    "q": "地図上に公園があれば、都市計画決定済みと言える？",
    "choices": [
      "その公園が都市計画に定められているかを確認する",
      "公園なら全て決定済みとみなす"
    ],
    "explain": "法が挙げる施設の中から、都市に必要なものを選んで都市計画に定めるため。",
    "updated": "公式解説ページ（改訂年月の表示なし）",
    "latest": "https://laws.e-gov.go.jp/law/343AC0000000100#Mp-At_11",
    "extra": []
  },
  {
    "id": "park",
    "name": "公園・遊具",
    "law": "都市公園法",
    "lawUrl": "https://laws.e-gov.go.jp/law/331AC0000000079",
    "source": "国土交通省『都市公園における遊具の安全確保に関する指針』",
    "url": "https://www.mlit.go.jp/toshi/park/content/001751662.pdf#page=19",
    "section": "「③安全点検の重要性」PDF 19–20頁",
    "fact": "設置後に長い期間が経過した遊具では、材料の劣化に加えて、利用者の動線や植栽による見通しなど周辺条件の変化も考慮する。",
    "point": "遊具の周囲。子どもが走る経路や、植栽によって見えにくくなった範囲に着目。",
    "q": "遊具自体に目立つ傷がない。周囲も確認する？",
    "choices": [
      "利用状況や動線、見通しも確認する",
      "部材の傷だけで点検を終える"
    ],
    "explain": "設置時から利用の仕方や周囲が変わることがある。重大事故につながる危険を発見した場合は適切な措置が必要。",
    "updated": "令和6年6月 改訂第3版",
    "latest": "https://www.mlit.go.jp/toshi/park/toshi_parkgreen_tk_000083.html",
    "extra": []
  },
  {
    "id": "pond",
    "name": "農業用ため池",
    "law": "農業用ため池の管理及び保全に関する法律",
    "lawUrl": "https://laws.e-gov.go.jp/law/431AC0000000017",
    "source": "農林水産省『ため池管理マニュアル』",
    "url": "https://www.maff.go.jp/j/nousin/bousai/bousai_saigai/b_tameike/attach/pdf/zirei-76.pdf#page=3",
    "section": "第1章 1.1 ため池の状態チェック ③・⑥・⑦",
    "fact": "点検項目には、洪水吐の流入口周辺の流木やごみ、堤体の沈下・せり出し、樋管周辺からの漏水が含まれる。",
    "point": "水を通す樋管と土の堤体が接する部分。洪水吐の流入口とは確認する対象が異なる。",
    "q": "流入口にごみがなければ、漏水もないと言える？",
    "choices": [
      "樋管の周囲から漏水していないか別に確認する",
      "流入口にごみがなければ漏水もない"
    ],
    "explain": "流入口を塞ぐ物と樋管まわりの漏水は別の点検項目。一方だけで両方の状態を判定できない。",
    "updated": "令和8年12月改訂",
    "latest": "https://www.maff.go.jp/j/nousin/bousai/bousai_saigai/b_tameike/zirei.html",
    "extra": []
  },
  {
    "id": "land",
    "name": "造成・盛土",
    "law": "宅地造成及び特定盛土等規制法",
    "lawUrl": "https://laws.e-gov.go.jp/law/336AC0000000191",
    "source":"e-Gov法令検索｜宅地造成及び特定盛土等規制法施行令",
    "url":"https://laws.e-gov.go.jp/law/337CO0000000016#Mp-At_7",
    "section":"第7条第1項第1号イ・ロ｜地盤について講ずる措置",
    "fact":"第7条第1項第1号の対象になる盛土では、各層の締固めに加え、内部に浸透した水を速やかに排除できる透水層を設ける規定があります。",
    "point":"ロの透水層は、盛土内部に浸透した地表水等を排除するためのものです。",
    "q":"イの締固めを確認した。ロの透水層についても、これで確認できた？",
    "choices":["透水層の設置は別に確認する","締固めを確認すれば透水層も確認済み"],
    "explain":"締固めと透水層は別の規定です。適用区域、対象となる工事、特例や自治体の技術基準は原本で確認してください。",
    "updated":"e-Gov掲載条文。施行日と適用関係は原本で確認",
    "latest":"https://laws.e-gov.go.jp/law/337CO0000000016",
    "extra": []
  },
  {
    "id": "road",
    "name": "道路工事・側溝",
    "law": "道路法",
    "lawUrl": "https://laws.e-gov.go.jp/law/327AC1000000180",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=7",
    "section": "第10編 10-1-10-3 第1・2項｜側溝工",
    "fact": "側溝は下流側又は低い側から据え、底面を滑らかな一様の勾配に仕上げる。現地条件により設計の勾配を採りにくいときは監督職員と協議する。",
    "point": "接続先から上流へ続く水路底。プレキャストU型側溝は継目の段差、付着、水密性にも着目する。",
    "q": "既設水路が図面より高く、設計勾配で接続できない。どう扱う？",
    "choices": [
      "設計図書について監督職員と協議する",
      "施工者だけで勾配を決めて据え付ける"
    ],
    "explain": "設計勾配どおりに施工することが難しい場合の協議は第1項、継目の扱いは第2項に示される。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": []
  },
  {
    "id": "bridge",
    "name": "橋梁工事・既製杭",
    "law": "道路法",
    "lawUrl": "https://laws.e-gov.go.jp/law/327AC1000000180",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=54",
    "section": "第3編 3-2-4-4 第14項｜第10編 10-3-6-3から参照",
    "fact": "橋台の既製杭で、指定の埋込み工法の先端処理がセメントミルク噴出撹拌方式又はコンクリート打設方式の場合、設計上の支持層付近に杭先端が達した時点で支持層を確認する。",
    "point": "杭先端と支持層。該当する杭と工法を特定し、支持層確認資料の保管・提示・提出を区別する。",
    "q": "この条項で、支持層の確認資料を請求されたら？",
    "choices": [
      "速やかに提示し、工事完成時にも提出する",
      "完成時の提出だけでよい"
    ],
    "explain": "受注者は確認資料を整備・保管し、監督職員から請求されたら速やかに提示する。工事完成時には監督職員に提出する。全ての杭工法への一律の要求ではない。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": [
      {
        "name": "第10編 10-3-6-3 橋台工・既製杭工",
        "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=29"
      }
    ]
  },
  {
    "id": "water",
    "name": "水道・管路",
    "law": "水道法",
    "lawUrl": "https://laws.e-gov.go.jp/law/332AC0000000177",
    "source": "国土交通省掲載『水道施設の点検を含む維持・修繕の実施に関するガイドライン』",
    "url": "https://www.mlit.go.jp/common/830005760.pdf#page=7",
    "section": "水道法第22条の2・水道法施行規則第17条の2｜PDF 7頁",
    "fact": "施設の状況を踏まえて、目視又は同等以上の方法など適切な方法で点検する。架空横断する管路等については、異状が生じたときの影響も頻度の適用条件となる。",
    "point": "道路や川の上を渡る水管橋。異状が給水や横断先に大きな支障を及ぼすおそれがあるかを確認する。",
    "q": "この条項の「おおむね5年に1回以上」を全ての埋設管にも一律に当てはめる？",
    "choices": [
      "対象の構造・条件を確認して適用する",
      "全ての管路に同じ頻度を適用する"
    ],
    "explain": "この頻度規定には施設の種類と条件がある。その他の施設にも状況に応じた点検が必要。",
    "updated": "令和5年3月改訂版・改正省令は令和6年4月施行",
    "latest": "https://www.mlit.go.jp/mizukokudo/watersupply/stf_seisakunitsuite_bunya_topics_bukyoku_kenkou_suido_seibi_index_00012.html",
    "extra": []
  },
  {
    "id": "inspect",
    "name": "橋梁点検",
    "law": "道路法施行規則",
    "lawUrl": "https://laws.e-gov.go.jp/law/327M50004000025",
    "source": "国土交通省 道路局『道路橋定期点検要領』技術的助言",
    "url": "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_1.pdf#page=1",
    "section": "1〜6｜適用範囲・頻度・体制・状態把握・診断・記録",
    "fact": "道路法上の道路にある橋長2.0m以上の橋が対象。5年に1回を基本とし、必要に応じて5年より短い間隔で行うことも検討する。必要な知識と技能を持つ人の体制で行う。",
    "point": "上部構造・下部構造・接続部の状態と、桁下を通る人への影響。近接目視又は同等の評価ができる方法で必要な情報を集める。",
    "q": "損傷の写真を1枚撮った。その部材だけで橋全体の健全性区分を決める？",
    "choices": [
      "施設単位で、次回点検までの状態や必要な措置を考慮して決める",
      "写った部材の外観だけで橋全体の区分を決める"
    ],
    "explain": "道路機能への支障や第三者被害の可能性を含め、必要な措置を検討する。結果は後で活用できる形で記録する。日常の巡回と定期点検は区別する。",
    "updated": "令和6年3月・運用の手引きは令和7年4月版（掲載更新5月7日）",
    "latest": "https://www.mlit.go.jp/road/sisaku/yobohozen/yobohozen.html",
    "extra": [
      {
        "name": "国土交通省『道路橋定期点検要領（令和6年3月）運用の手引き』令和7年4月版・3.2 記録様式の構成",
        "url": "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_23.pdf#page=10"
      }
    ]
  },
  {
    "id": "newroad",
    "name": "新設道路・路床",
    "law": "道路法",
    "lawUrl": "https://laws.e-gov.go.jp/law/327AC1000000180",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=52",
    "section": "第1編 1-2-4-4 第1・2項｜路床盛土工",
    "fact": "路床の盛土箇所に管渠などがある場合、偏った圧力がかからないよう、管渠の両側から盛土をして締め固める。",
    "point": "道路の下を横断する管の両側。盛土の進み方と管への偏圧の関係を確認する。",
    "q": "管の片側の盛土を先に全て仕上げてよい？",
    "choices": [
      "両側から進めて偏圧を防ぐ",
      "片側だけを先に仕上げる"
    ],
    "explain": "規定の目的は偏圧の防止。想定外の不良地盤で締固め基準を確保できない場合は、第1項により処理方法の協議も必要。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": []
  },
  {
    "id": "tunnel",
    "name": "トンネル工事",
    "law": "道路法",
    "lawUrl": "https://laws.e-gov.go.jp/law/327AC1000000180",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=61",
    "section": "第10編 10-6-3-2 第1・2項｜トンネル（NATM）の掘削工",
    "fact": "地山のゆるみを防ぎ、設計断面を超えて掘る余掘を少なくする。余掘が生じたときは適切な処理が必要。",
    "point": "設計断面と掘削面の違い。爆破後の掘削面のゆるみや浮石には、別に除去の規定がある。",
    "q": "掘削断面が計画より大きければ、余掘部分はそのままでよい？",
    "choices": [
      "余掘が生じた部分には適切な処理が必要",
      "広いほどよいので処理は不要"
    ],
    "explain": "第1項では余掘を少なくし、余掘が生じた場合は適切に処理することが求められる。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": []
  },
  {
    "id": "patrol",
    "name": "道路巡回",
    "law": "道路法",
    "lawUrl": "https://laws.e-gov.go.jp/law/327AC1000000180",
    "source": "国土交通省 道の相談室『道路の建設・管理』",
    "url": "https://www.mlit.go.jp/road/soudan/soudan_08b_04.html",
    "section": "道路保守・管理｜国管理の国道のパトロール、回答1〜3",
    "fact": "国管理の国道では、通常巡回、定期巡回、異常時巡回に分けている。通常巡回では道路の異状や利用状況などを確認する。",
    "point": "大雨や地震の後の異常時巡回で確認するのは、施設の被災状況や通行の可否など。",
    "q": "地震後の異常時巡回で、施設の損傷に加えて確認することは？",
    "choices": [
      "通行できるかどうか",
      "次回の舗装工事の予定価格"
    ],
    "explain": "通行可否は異常時巡回の把握事項。国管理の国道の説明なので、市町村道の巡回頻度や体制は所属先の定めを確認する。",
    "updated": "国管理の国道に関する公式解説（改訂年月の表示なし）",
    "latest": "https://www.mlit.go.jp/road/soudan/soudan_08b_04.html",
    "extra": []
  },
  {
    "id": "sewer",
    "name": "下水道・点検",
    "law": "下水道法",
    "lawUrl": "https://laws.e-gov.go.jp/law/333AC0000000079",
    "source": "下水道法施行令（e-Gov法令検索）",
    "url": "https://laws.e-gov.go.jp/law/334CO0000000147#Mp-At_5_12",
    "section": "第5条の12 第1項第2号・第3号｜公共下水道・流域下水道",
    "fact": "腐食のおそれが大きいものとして国土交通省令で定める排水施設には、5年に1回以上の適切な頻度で点検する規定がある。",
    "point": "管路のうち当該規定の対象となる箇所。対象と点検履歴を照合する。",
    "q": "第3号の頻度を適用する範囲は？",
    "choices": [
      "腐食のおそれが大きいものとして省令で定める排水施設",
      "この規定だけで全ての下水道管路に一律適用"
    ],
    "explain": "第3号では対象が限定されている。対象以外の施設も、第2号に基づく適切な点検の確認が必要。",
    "updated": "e-Gov掲載条文・適用時点の施行版を確認",
    "latest": "https://laws.e-gov.go.jp/law/334CO0000000147",
    "extra": [
      {
        "name": "国土交通省『下水道管路メンテナンス年報』",
        "url": "https://www.mlit.go.jp/mizukokudo/sewerage/mizukokudo_sewerage_tk_000904.html"
      }
    ]
  },
  {
    "id": "disaster",
    "name": "災害復旧",
    "law": "公共土木施設災害復旧事業費国庫負担法",
    "lawUrl": "https://laws.e-gov.go.jp/law/326AC0000000097",
    "source": "国土交通省『市町村における災害復旧事業の円滑な実施のためのガイドライン』",
    "url": "https://www.mlit.go.jp/river/bousai/hukkyu/pdf/saigaihukkyu_guideline.pdf#page=16",
    "section": "被災箇所調査・応急復旧｜TEC-FORCEの調査結果の活用、PDF 16頁",
    "fact": "市町村は、TEC-FORCEによる被災調査の結果を被害全体の把握に加え、災害査定の書類にも活用できる。",
    "point": "被災箇所の位置図と状況写真。どの施設の、どの箇所を示す資料かを対応させる。",
    "q": "支援チームが作った位置図と写真は、被害の概況報告だけに使う？",
    "choices": [
      "災害査定の資料にも活用できる",
      "概況把握だけに用途が限られる"
    ],
    "explain": "ガイドラインは調査結果の活用先に災害査定書類を挙げている。これだけで採択や復旧工法が決まるわけではない。",
    "updated": "令和5年4月 第2稿",
    "latest": "https://www.mlit.go.jp/river/bousai/hukkyu/hukkyu_shien.html",
    "extra": []
  },
  {
    "id": "design",
    "name": "設計・積算",
    "law": "公共工事の品質確保の促進に関する法律",
    "lawUrl": "https://laws.e-gov.go.jp/law/417AC1000000018",
    "source": "公共工事の品質確保の促進に関する法律（e-Gov法令検索）",
    "url": "https://laws.e-gov.go.jp/law/417AC1000000018#Mp-At_7",
    "section": "第7条第1項第1号｜発注者等の責務",
    "fact": "予定価格の作成に当たっては、適切な仕様書と設計書を基に、経済社会情勢の変化、市場の労務・資材の取引価格や施工の実態などを踏まえる。",
    "point": "積算に採用した労務費・資材費と、工事の条件に対応する市場価格や施工実態との関係。",
    "q": "同じ工種なら、前年度の価格を確認なしで流用してよい？",
    "choices": [
      "経済情勢や市場価格、実際の施工条件などを反映させる",
      "工種名が同じなら前年度の金額をそのまま使う"
    ],
    "explain": "同じ工種名でも市場や施工条件は変わり得る。第7条は予定価格の作成に関する発注者の責務を定めている。",
    "updated": "e-Gov掲載条文・適用時点の施行版を確認",
    "latest": "https://laws.e-gov.go.jp/law/417AC1000000018",
    "extra": []
  },
  {
    "id": "documents",
    "name": "提出書類",
    "law": "地方自治法",
    "lawUrl": "https://laws.e-gov.go.jp/law/322AC0000000067",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=8",
    "section": "第3編 3-1-1-9 第1項｜提出書類",
    "fact": "この仕様書では、受注者は通達、マニュアル、様式集などに従って提出書類を作成する。定めがないものは監督職員の指示する様式を用いる。",
    "point": "書類名と適用する様式の対応。提出と提示の定義は第1編1-1-1-2の第18・19項を参照。",
    "q": "適用する通達や様式集などに様式の定めがない場合は？",
    "choices": [
      "監督職員の指示する様式に従う",
      "受注者が任意の様式に決めてよい"
    ],
    "explain": "この条項は契約に適用される仕様書のルール。自治体の全案件で同一の国様式を必ず使うという意味ではない。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": [
      {
        "name": "第1編 1-1-1-2 第18・19項 提出と提示",
        "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=3"
      }
    ]
  },
  {
    "id": "traffic",
    "name": "交通規制",
    "law": "道路交通法",
    "lawUrl": "https://laws.e-gov.go.jp/law/335AC0000000105",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=29",
    "section": "第1編 1-1-1-37 第5項｜供用中の公共道路の工事",
    "fact": "この仕様書では、供用中の公共道路に係る工事を行う受注者は、交通の安全について監督職員、道路管理者、所轄警察署と打合せを行う。",
    "point": "道路上の工事・作業に関する道路交通法第77条の許可と、道路法上の道路管理者が管理のために行う工事等についての道路交通法第80条の協議を区別する。",
    "q": "供用中の公共道路に係る工事で、この仕様書が求める交通安全の打合せ先は？",
    "choices": [
      "監督職員・道路管理者・所轄警察署",
      "監督職員だけ"
    ],
    "explain": "打合せ先は三者。仕様書上の打合せと法令上の手続は区別する。発注者が自治体というだけで道路交通法第80条の特例を一律に適用することはできない。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": [
      {
        "name": "道路交通法第77条 道路の使用の許可",
        "url": "https://laws.e-gov.go.jp/law/335AC0000000105#Mp-At_77"
      },
      {
        "name": "道路交通法第80条 道路の管理者の特例",
        "url": "https://laws.e-gov.go.jp/law/335AC0000000105#Mp-At_80"
      }
    ]
  },
  {
    "id": "safety",
    "name": "安全講習会場",
    "law": "労働安全衛生法",
    "lawUrl": "https://laws.e-gov.go.jp/law/347AC0000000057",
    "source": "国土交通省 関東地方整備局『土木工事共通仕様書』",
    "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=23",
    "section": "第1編 1-1-1-31 第11〜13項｜定期安全研修・訓練等",
    "fact": "この仕様書では工事着手後、月当たり半日以上を割り当て、全作業員が参加する安全研修・訓練等を行う。全員の同時参加が難しければ複数回に分けられる。",
    "point": "工事に応じた具体的な教育・訓練計画を施工計画書で確認。実施状況を記録した資料は受注者が整備・保管し、監督職員の請求時に直ちに提示する。",
    "q": "同じ日に全員の参加が難しい。仕様書上の扱いは？",
    "choices": [
      "複数回に分けて全作業員が参加する",
      "代表者の出席だけで参加を完了とする"
    ],
    "explain": "日程を分けられることと、参加者を限定できることは異なる。月当たり半日以上という条件はこの仕様書の規定。教材の視聴だけで法定の教育や資格取得が完了するわけではない。",
    "updated": "令和8年3月改定・契約で採用した場合に適用",
    "latest": "https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html",
    "extra": []
  },
  {
    "id": "machines",
    "name": "建設機械・大きさと用途",
    "law": "労働安全衛生規則",
    "lawUrl": "https://laws.e-gov.go.jp/law/347M50002000032",
    "source": "労働安全衛生規則（e-Gov法令検索）",
    "url": "https://laws.e-gov.go.jp/law/347M50002000032#Mp-At_155",
    "section": "第155条第1〜3項｜車両系建設機械の作業計画",
    "fact": "車両系建設機械を使う事業者は事前調査に応じた作業計画を定め、それに従う。計画には機械の種類と能力、運行経路、作業方法を示す。",
    "point": "機体の大きさと作業能力を混同しない。作業計画に記載した運行経路と作業方法は、関係労働者に周知する必要がある。",
    "q": "機械の種類と能力だけを書いた。作業計画にはほかに何を記載する？",
    "choices": [
      "運行経路と作業方法",
      "機体の全長だけ"
    ],
    "explain": "第2項は三つの事項を求める。機体寸法の情報だけでは、どこを移動してどのように作業するかを示せない。機種指定が契約にある場合は適用仕様書も照合する。",
    "updated": "e-Gov掲載条文・適用時点の施行版を確認",
    "latest": "https://laws.e-gov.go.jp/law/347M50002000032",
    "extra": [
      {
        "name": "関東地方整備局『土木工事共通仕様書』第1編 1-1-1-31 第4項 使用する建設機械（令和8年3月改定）",
        "url": "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=22"
      }
    ]
  }
];
window.sites.push(
{id:'drone',name:'ドローン測量',law:'航空法',lawUrl:'https://laws.e-gov.go.jp/law/327AC0000000231',source:'国土交通省 航空局「無人航空機の飛行許可・承認手続」',url:'https://www.mlit.go.jp/koku/koku_fr10_000042.html',section:'飛行許可・承認制度の概要',latest:'https://www.mlit.go.jp/koku/koku_fr10_000042.html',updated:'航空局公式掲載ページ',fact:'飛行する空域と方法によって、特定飛行に該当するかが変わります。特定飛行は原則として許可・承認の手続が必要です。',point:'関東地方整備局は、ドローンや地上レーザースキャナーで広い範囲の地形を取得する3次元起工測量を省人化の例に挙げています。',q:'公共工事の測量なら、場所や飛ばし方を確認せずに飛行できる？',choices:['飛行する空域と方法を照合し、必要な手続を確認する','公共工事なら条件の確認は不要'],explain:'測量の目的だけで飛行の可否は決まりません。機体・操縦者や立入管理措置等に応じた例外は航空局の手続で確認し、公共測量の成果に関する条件は別に確認します。図は飛行許可や飛行経路の例を示すものではありません。',extra:[{name:'関東地方整備局｜ICT施工の活用効果③・3次元起工測量',url:'https://www.ktr.mlit.go.jp/ktr_content/content/000941821.pdf#page=35'},{name:'国土地理院｜作業規程の準則',url:'https://www.gsi.go.jp/gijyutukanri/gijyutukanri41018'},{name:'測量法',url:'https://laws.e-gov.go.jp/law/324AC0000000188'}]},
{id:'coast',name:'河口・海岸',law:'海岸法',lawUrl:'https://laws.e-gov.go.jp/law/331AC0000000101',source:'国土交通省ほか 海岸保全施設維持管理マニュアル',url:'https://www.mlit.go.jp/kowan/content/001991595.pdf#page=50',section:'表4.6 突堤・ヘッドランド（被覆ブロック型）の一次点検項目',latest:'https://www.mlit.go.jp/kowan/kowan_fr7_000130.html',updated:'令和8年3月一部変更',fact:'被覆材の移動・沈下・散乱と、ブロック自体の破損は異なる点検項目です。',point:'石やブロックの位置の変化と、ひび割れや損傷の有無を分けて観察します。',q:'被覆ブロックが割れていない。これで移動の有無も分かる？',choices:['割れとは別に、移動や散乱がないかを見る','割れがなければ移動もないと判断する'],explain:'破損と配置の変化は別に確認します。海岸の全施設に同じ点検項目を適用せず、対象施設の表を確認してください。'})

window.sites.push({id:'sabo',law:'砂防法',lawUrl:'https://laws.e-gov.go.jp/law/130AC0000000029',source:'国土交通省 関東地方整備局『土木工事共通仕様書』',updated:'令和8年3月改定・契約で採用した場合に適用',latest:'https://www.ktr.mlit.go.jp/gijyutu/gijyutu00000035.html',name:'砂防・堰堤本体工',url:'https://www.ktr.mlit.go.jp/ktr_content/content/000941513.pdf#page=5',section:'第8編 8-1-8-4 第1項｜コンクリート堰堤本体工',fact:'コンクリート打込み前に、受注者は基礎岩盤面の浮石や堆積物、油、岩片等を取り除き、圧力水等で清掃して溜水や砂等を除去します。',point:'手前の岩盤のくぼみに注目。完成形を示す奥の堰堤と、打込み前の岩盤を並べた模式図です。',q:'清掃後、岩盤のくぼみに水と砂が残っています。第1項に照らして確認することは？',choices:['溜水と砂等の除去まで行ったか','圧力水を使用したかだけ'],explain:'清掃方法だけでは確認が足りません。第1項は清掃後に溜水や砂等を取り除くことまで定めています。契約で採用した仕様書を確認してください。',extra:[]})

;(()=>{
 const s=sites.find(s=>s.id==='sewer')
 const next='https://www.mlit.go.jp/report/press/mizukokudo13_hh_000773.html'
 s.updated+='　改正法の一部を除く施行予定日は令和9年1月12日。既に施行された規定もあるので適用日を確認してください。'
 s.extra=[...(s.extra||[]),{url:next,name:'国土交通省 改正法の施行期日と例外（12月4日発表・頁なし）'}]
 if(Date.now()>=Date.parse('2027-01-12T00:00:00+09:00')){delete window.copies[s.url];s.section='改正後の条文を再照合中。原本の施行日を確認してください。';s.fact=s.point=s.explain=s.q='';s.choices=[]}
})()

;(()=>{const s=sites.find(s=>s.id==='patrol')
s.extra=[{url:s.url,name:s.source+'　国管理の国道'}]
Object.assign(s,{source:'国土交通省「国が管理する一般国道及び高速自動車国道の維持管理基準（案）」',section:'第3章 3.1（1）1）〜4）道路巡回',updated:'令和8年12月・直轄国道の例',url:'https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page=2',latest:'https://www.mlit.go.jp/road/sisaku/ijikanri/ijikanri.html'})})()

;window.sites.push({
  "id": "forest",
  "name": "治山・山腹の緑化",
  "law": "森林法 第10条の15 第4項第4号（協定における治山事業の定義）",
  "lawUrl": "https://laws.e-gov.go.jp/law/326AC1000000249#Mp-At_10_15",
  "source": "林野庁『治山技術基準（総則・山地治山編）』",
  "url": "https://www.rinya.maff.go.jp/j/sekou/kizyun/attach/pdf/gijutu_kijun-47.pdf#page=210",
  "section": "第2編 第5章 4-2-3 筋工の目的・種別",
  "updated": "令和5年5月1日改訂｜山地治山事業。令和8年2月20日正誤表の対象は別項の落石防護工。",
  "latest": "https://www.rinya.maff.go.jp/j/sekou/kizyun/gijutu_kijun.html",
  "fact": "筋工は、斜面に水平な段を設けて雨水を分散し、地表が削られるのを防ぎ、植物が育ちやすい環境を整える工法です。",
  "point": "石筋工の例では、積んだ石の山側に土を埋め、苗木の植え場所をつくります（冊子201頁）。段の寸法・本数は模式例です。",
  "q": "植生調査で、崩壊地の中だけを調べればよい？",
  "choices": [
    "周辺部の植生も調べる",
    "崩壊地の中だけ調べる"
  ],
  "explain": "第2章 8-4-5（冊子60頁）では、崩壊地内と周辺部の草本・木本の種類や生育状況などを調査します。崩壊地内では、侵入した植生の面積率も求めます。自然復旧の可能性や導入する植生を検討するための調査です。",
  "extra": [
    {
      "name": "設問の根拠　第2章 8-4-5 植生調査（冊子60頁）",
      "url": "https://www.rinya.maff.go.jp/j/sekou/kizyun/attach/pdf/gijutu_kijun-47.pdf#page=70"
    },
    {
      "name": "第5章 4-2-3-2 石筋工と埋め土（冊子201頁）",
      "url": "https://www.rinya.maff.go.jp/j/sekou/kizyun/attach/pdf/gijutu_kijun-47.pdf#page=211"
    },
    {
      "name": "第5章 4-3-3-1 植栽工の目的（冊子212頁）",
      "url": "https://www.rinya.maff.go.jp/j/sekou/kizyun/attach/pdf/gijutu_kijun-47.pdf#page=222"
    }
  ]
})

// 現行条文・改訂当時の引用・発表を別の入口にする。
;(()=>{
 const by=id=>sites.find(v=>v.id===id)
 const water=by('water')
 const historical=water.url
 water.url='https://laws.e-gov.go.jp/law/332M50000100045#Mp-At_17_2'
 water.latest='https://laws.e-gov.go.jp/law/332M50000100045'
 water.source='水道法施行規則（e-Gov法令検索）'
 water.updated='令和8年9月17日施行版　令和8年12月26日照合'
 water.section='第17条の2 第1項第2・3号｜点検方法と対象施設'
 water.fact='水道施設の状況を勘案し、適切な時期に目視又は同等以上の方法など適切な方法で点検します。道路・河川・鉄道等を架空横断する管路等のうち、異状が生じると水の供給又は横断先に大きな支障を及ぼすおそれがあるものは、おおむね5年に1回以上の適切な頻度で点検します。'
 water.extra=[{name:'水道法 第22条の2 第1項　水道事業者の維持・修繕',url:'https://laws.e-gov.go.jp/law/332AC0000000177#Mp-At_22_2'},{name:'改訂当時の参考　令和5年3月版ガイドライン 表1.1.1（冊子3頁、PDF7頁）。省令名等は当時の表記',url:historical}]
 ;(by('city').extra??=[]).push({name:'都市計画法 第11条第1項第1〜3号　交通施設・公共空地・供給処理施設',url:'https://laws.e-gov.go.jp/law/343AC0000000100#Mp-At_11'})
 by('coast').section='表-4.6　突堤・ヘッドランド（被覆ブロック型）の天端・法面被覆工　冊子41頁・PDF50頁'
 by('coast').fact='突堤・ヘッドランド（被覆ブロック型）の天端・法面被覆工では、移動・沈下・散乱とブロック破損を別の点検項目として示しています。'
 by('park').section='③安全点検の重要性　冊子13〜14頁・PDF19〜20頁'
 by('disaster').section='公共土木施設の被災状況の調査　冊子15頁・PDF16頁'
 by('machines').point='事業者は、作業計画に示した運行経路と作業方法を関係労働者に周知します。'
 by('machines').explain='第2項に示すのは使用する機械の種類と能力、運行経路、作業方法です。第3項で周知を求めているのはそのうち第2号と第3号です。'
})()
