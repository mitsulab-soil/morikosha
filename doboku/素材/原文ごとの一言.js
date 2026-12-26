// 開いた原文の見出し・頁または施行版・URLの組に対する解説。見出しや出典の変更後は再照合まで隠す。
;(()=>{
 const sources={
 "earthworkSources": [
  [
   "2.1.1　2（1）掘削と床掘り",
   57,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=57",
   11,
   "掘った場所と目的を見て、掘削と床掘りのどちらに当たるか確かめよう。"
  ],
  [
   "2.1.1　3（1）土工表 注1・2",
   60,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=60",
   11,
   "土工表の数字を使う前に、表の下の注1・2を確認しよう。"
  ],
  [
   "1.2　数量計算方法",
   11,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=11",
   11,
   "どの形を、どんな方法で数量にしたのかな。計算方法の原則に戻ろう。"
  ],
  [
   "1.5　表1 土工量の単位と数位",
   13,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=13",
   11,
   "掘った土の量を何の単位で、どの桁まで計算するか。表1で探そう。"
  ],
  [
   "2.1.1　4（1）2）道路の距離",
   64,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=64",
   11,
   "二つの断面の間は、どこに沿って測る？　道路の距離の定めを見よう。"
  ],
  [
   "2.1.1　4 数量算出方法",
   63,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=63",
   11,
   "断面積と断面間の距離を図から拾って、数量の算出方法と照らそう。"
  ],
  [
   "1.6　設計表示単位及び数位",
   14,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=14",
   11,
   "計算した値を設計書に載せるとき、表示する単位と桁を確認しよう。"
  ],
  [
   "1.6　別表1 土工・掘削工・掘削",
   15,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=15",
   11,
   "別表の土工から掘削工、掘削の行へ。表示する数位を見よう。"
  ],
  [
   "2.1.1　1 適用",
   57,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=57",
   11,
   "この工事の土工量に使える節かな。まず適用する範囲を読もう。"
  ],
  [
   "2.1.1　4（1）1）掘削の算出区分",
   63,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=63",
   11,
   "掘削する地盤や作業の条件が違う所を、どんな区分で集計するかな？"
  ],
  [
   "1.2　体積の計算",
   11,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=11",
   11,
   "断面から体積に変えるところだよ。計算に使う長さと面積を確認しよう。"
  ],
  [
   "2.1.1　3（1）土工表 掘削の行",
   60,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=60",
   11,
   "土工表で掘削の行をたどって、数量を分ける欄を見てね。"
  ],
  [
   "1.6　数量の丸め",
   14,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=14",
   11,
   "どの段階の数値を、どの桁で丸めるのかな。計算の途中と設計表示を区別しよう。"
  ]
 ],
 "groundSources": [
  [
   "Ⅰ 4（3）明示した条件と現場の相違",
   17,
   "https://www.ktr.mlit.go.jp/ktr_content/000697185.pdf#page=17",
   12,
   "図面に示された地盤と、掘って見えた地盤。どこが違うか照らそう。"
  ],
  [
   "Ⅵ 第18条1項4号　通知と確認請求",
   79,
   "https://www.ktr.mlit.go.jp/ktr_content/000697185.pdf#page=79",
   12,
   "現場の条件が違うとき、誰に通知し、何を確認してもらうか見てね。"
  ],
  [
   "1-1-1-3 第2項　照査と資料",
   7,
   "https://www.ktr.mlit.go.jp/ktr_content/000941508.pdf#page=7",
   3,
   "受注者が照査することと、確認のために示す資料を分けて読もう。"
  ],
  [
   "Ⅵ 第18条2・3項　調査と通知",
   79,
   "https://www.ktr.mlit.go.jp/ktr_content/000697185.pdf#page=79",
   12,
   "確認を求められた後は、調査と結果の通知を誰が行うかをたどろう。"
  ],
  [
   "Ⅲ（2）照査の範囲・事例2",
   58,
   "https://www.ktr.mlit.go.jp/ktr_content/000697185.pdf#page=58",
   12,
   "この事例では、どの作業までが照査の範囲かを確かめよう。"
  ],
  [
   "Ⅵ 第18条4・5項　変更の条件",
   79,
   "https://www.ktr.mlit.go.jp/ktr_content/000697185.pdf#page=79",
   12,
   "設計図書の変更と、工期や請負代金額の変更で条件を見比べよう。"
  ],
  [
   "1-1-1-18　設計図書の変更",
   14,
   "https://www.ktr.mlit.go.jp/ktr_content/000941508.pdf#page=14",
   3,
   "地盤の違いが確認された後、設計図書はどんな手続で変わるかな？"
  ],
  [
   "1-1-1-1 第3・4項　優先事項と不整合",
   1,
   "https://www.ktr.mlit.go.jp/ktr_content/000941508.pdf#page=1",
   3,
   "図面と仕様書の記載に違いがあるとき、優先するものと確認先を読もう。"
  ]
 ],
 "handoverSources": [
  [
   "1-1-1-24 第1・2項　通知と全要件",
   17,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=17",
   3,
   "完成通知を出す場面だよ。検査を受けるための条件を全部確認しよう。"
  ],
  [
   "8-2　完成検査関係の書類一覧",
   122,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=122",
   10,
   "どの書類が必要かな。完成検査関係の一覧と手元の書類を照らそう。"
  ],
  [
   "1-1-1-24 第3・4項　検査日と検査内容",
   18,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=18",
   3,
   "検査日は誰が知らせる？　検査で何を調べるかと分けて読もう。"
  ],
  [
   "1-1-1-24 第5・6項　修補指示と期間",
   18,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=18",
   3,
   "修補の指示を受けたら、どの期間を確認するのかな？"
  ],
  [
   "3-1-1-7 第2項　工事完成図",
   6,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=6",
   3,
   "実際に造った形を示す工事完成図。どの図面が対象か確認しよう。"
  ],
  [
   "3-1-1-7 第3項　工事管理台帳",
   6,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=6",
   3,
   "この施設のどんな情報を工事管理台帳に残すのかを読もう。"
  ],
  [
   "表3-1-2　橋梁上部工の行（凡例は原頁）",
   7,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=7",
   3,
   "橋の上部工の行を横にたどって、記号の意味を凡例で確認しよう。"
  ],
  [
   "8-2-2　引渡書",
   125,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=125",
   10,
   "引渡書で、どの工事を誰に引き渡すか確認してね。"
  ],
  [
   "3-1-1-7 第1項　納品と維持管理",
   5,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=5",
   3,
   "完成後に維持管理する人を思い浮かべて。引き継ぐ資料を確認しよう。"
  ],
  [
   "10-7　修補完了届",
   175,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=175",
   10,
   "直した箇所の記録と、修補完了届の項目を照らそう。"
  ],
  [
   "8-2-1　検査結果の通知例",
   124,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=124",
   10,
   "この書類は検査結果を知らせる例だよ。通知を出す人と受け取る人を見よう。"
  ],
  [
   "1-1-1-23　工事完成図の作成",
   17,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=17",
   3,
   "工事完成図をいつ、どう作成するか。該当条文で確認しよう。"
  ],
  [
   "3-1-1-7 第4・5項　電子成果品",
   6,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=6",
   3,
   "電子成果品にまとめる対象と、納める方法を読み分けよう。"
  ],
  [
   "1-1-1-2 第29・31〜33項　工事書類と成果品",
   5,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=5",
   3,
   "書類と成果品、似ているけれど定義が違うよ。手元の資料はどちらかな？"
  ],
  [
   "改訂概要　参照する仕様書の版",
   5,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=5",
   10,
   "マニュアルの条番号はどの版のものかな。契約で使う仕様書と比べよう。"
  ],
  [
   "運用上の注意 1　適用範囲",
   6,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=6",
   10,
   "この工事がマニュアルの対象かどうか、適用範囲から見よう。"
  ]
 ],
 "periodicSources": [
  [
   "1〜3　適用・頻度・体制",
   1,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_1.pdf#page=1",
   6,
   "この橋が対象かを見てから、点検の頻度と、診断に必要な知識や技能を確かめよう。"
  ],
  [
   "4　状態の把握",
   1,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_1.pdf#page=1",
   6,
   "この支点まで、どこから何が見える？　近接目視と同等の評価ができるかを考えよう。"
  ],
  [
   "参考資料2　① 腐食・支承部と支点部",
   370,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_16.pdf#page=370",
   6,
   "支承の周りと、桁の支点付近を見比べよう。写真の腐食の例と、同じ行の説明を一緒に読んでね。"
  ],
  [
   "参考資料2　⑥ 支承の機能障害・主桁の例",
   400,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_16.pdf#page=400",
   6,
   "主桁のウエブと下フランジの境界を、同じ行の説明と見比べよう。"
  ],
  [
   "参考資料2　⑤ 床版ひびわれ",
   390,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_16.pdf#page=390",
   6,
   "床版を下から見上げてみよう。ひびわれの広がり方を写真と説明で照らそう。"
  ],
  [
   "Ⅰ 4.1 様式1 ⑦　路下条件",
   15,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_23.pdf#page=15",
   6,
   "橋の下には何がある？　道路をまたぐなら、緊急輸送道路の指定状況も様式で見よう。"
  ],
  [
   "5（1）〜（3）　診断の区分",
   1,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_1.pdf#page=1",
   6,
   "目に入った損傷だけで区分を決めず、橋の機能や第三者への影響も順に考えよう。"
  ],
  [
   "6（1）続き・（2）　記録",
   2,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_1.pdf#page=2",
   6,
   "次の点検をする人が何をたどれるかな。残す内容と保存について見よう。"
  ],
  [
   "第1章 1（1）　直轄要領の適用範囲",
   11,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_16.pdf#page=11",
   6,
   "この写真は国が管理する橋の要領にあるよ。まず適用範囲を確かめてね。"
  ],
  [
   "6（1）　記録の目的",
   1,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_1.pdf#page=1",
   6,
   "次の維持管理に、どんな記録を引き継ぐか。第6項の冒頭から読もう。"
  ],
  [
   "Ⅰ 4.1 様式1 ⑰　定期点検実施年月日",
   22,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_23.pdf#page=22",
   6,
   "何の日付を記す欄かな？　様式1の⑰で、点検を実施した日の扱いを確認しよう。"
  ],
  [
   "Ⅰ 1　手引きの位置付け",
   3,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_23.pdf#page=3",
   6,
   "この手引きは何を補っているかな。技術的助言との関係から見てね。"
  ],
  [
   "Ⅰ 表4.7　上部・接続部・下部の機能の例",
   24,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_23.pdf#page=24",
   6,
   "桁から支承、橋脚へ。上部・接続部・下部が受け持つ機能を表で追ってみよう。"
  ],
  [
   "参考資料2 冒頭　事例を読むときの留意点",
   367,
   "https://www.mlit.go.jp/road/sisaku/yobohozen/tenken/yobo7_16.pdf#page=367",
   6,
   "似た写真があっても、それだけで診断できるかな。参考事例を使う前の注意を読もう。"
  ]
 ],
 "patrolSources": [
  [
   "1.2 適用の範囲",
   1,
   "",
   6,
   "この道は誰が管理しているかな。まず、国が管理するどの道路を扱うか確認しよう。"
  ],
  [
   "3.1（1）道路巡回",
   2,
   "",
   6,
   "普段の見回り、施設を歩いて見るとき、異常時。目的の違いで三つを見分けよう。"
  ],
  [
   "3.1（1）1）通常巡回",
   2,
   "",
   6,
   "路面の異状と、道路の使われ方。走りながら何を把握する巡回かを見よう。"
  ],
  [
   "3.1（1）2）定期巡回",
   2,
   "",
   6,
   "車からだと見えにくい所を思い浮かべて。徒歩でどんな施設の状況を把握するか読もう。"
  ],
  [
   "3.1（1）3）異常時巡回",
   2,
   "",
   6,
   "石が落ちた斜面と路面を見比べて。被災状況と通行の可否は別々の確認事項だよ。"
  ],
  [
   "3.1（1）4）支援技術",
   2,
   "",
   6,
   "何を把握して、結果をどう使う？　支援技術の特性と照らし合わせよう。"
  ],
  [
   "3.1（3）利用者からの情報",
   3,
   "",
   6,
   "巡回の合間に利用者が異状に気づいたら？　情報を受け取る例に道路緊急ダイヤルがあるよ。"
  ]
 ],
 "drainageSources": [
  [
   "10-1-10-3 第1項　水路勾配",
   7,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=7",
   3,
   "水が流れる方向に底をたどろう。勾配の確保が難しいときの協議先は誰かな？"
  ],
  [
   "10-1-10-3 第2項　継目部の施工",
   7,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=7",
   3,
   "側溝のつなぎ目を見よう。継目部で気をつけることを原文で確かめてね。"
  ],
  [
   "10-1-10-5 第1・2項　基礎・接続部",
   8,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=8",
   3,
   "ますを支える基礎と、側溝がつながる所を分けて見よう。"
  ],
  [
   "10-1-10-5 第3・4項　高さ調整・蓋",
   8,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=8",
   3,
   "ますの高さを合わせる所と、蓋の納まりを順番に見よう。"
  ],
  [
   "3.1（1）2）・3）　定期巡回と異常時巡回",
   2,
   "https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page=2",
   6,
   "施設を歩いて見るときと、大雨の後とでは、何を把握するのかな？"
  ],
  [
   "3.2（1）3）・（2）　排水構造物清掃",
   3,
   "https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page=3",
   6,
   "水の通り道に土砂がたまっているね。排水構造物の清掃に関する条件を読もう。"
  ],
  [
   "10-14-20-1 第1・2項　適用・出来高確認",
   113,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=113",
   3,
   "清掃を終えた後、どのように出来高を確認するかを見よう。"
  ],
  [
   "10-14-20-5 第1〜3項　排水施設清掃工",
   114,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=114",
   3,
   "排水施設のどこを清掃する？　各項で作業の対象を確認しよう。"
  ],
  [
   "1.2　適用の範囲",
   1,
   "https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page=1",
   6,
   "国が管理する道路の資料だよ。自治体の路線では管理者の基準も確かめてね。"
  ],
  [
   "10-14-5-3・5　維持工事からの参照",
   101,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=101",
   3,
   "維持工事で側溝やますを施工する場合、どの条項へ続くのか見よう。"
  ],
  [
   "3.1（1）1）　通常巡回",
   2,
   "https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page=2",
   6,
   "いつもの見回りで、路面の異状や道路の利用状況をどう見るか読もう。"
  ],
  [
   "3.2（1）　清掃の区分",
   3,
   "https://www.mlit.go.jp/road/sisaku/ijikanri/pdf/iji_kijun202612.pdf#page=3",
   6,
   "どこを掃除するかな？　排水構造物の清掃がどの区分か探してね。"
  ]
 ],
 "papersSources": [
  [
   "1-1-1-6 第1項　提出時期と記載事項",
   7,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=7",
   3,
   "最初の作業はいつかな。施工計画書の提出時期と、書く項目を分けて確認しよう。"
  ],
  [
   "1-1-1-6 第1項（7）施工方法",
   8,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=8",
   3,
   "現場でどんな順に作業する？　施工計画書の「施工方法」の欄を探してね。"
  ],
  [
   "（7）施工方法　作業フロー・留意事項",
   20,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=20",
   10,
   "作業の順番を追いながら、どこに留意事項を添えるか確認しよう。"
  ],
  [
   "作業フロー（重力式擁壁）の記載例",
   22,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=22",
   10,
   "この図は重力式擁壁の記載例だよ。自分の工事ではどの作業が対応するかな？"
  ],
  [
   "1-1-1-6 第2・3項　変更と詳細",
   8,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=8",
   3,
   "施工方法が変わったときの扱いと、詳細を求められたときの扱いを読み分けよう。"
  ],
  [
   "1-1-1-2 第18・19項　提出と提示",
   3,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=3",
   3,
   "書類を渡すのか、見せて確認してもらうのか。提出と提示の定義を見よう。"
  ],
  [
   "第1章 第2節 第1項　品質規格証明書",
   1,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941509.pdf#page=1",
   3,
   "この材料の品質を何で証明する？　証明書の扱いを条文から確認しよう。"
  ],
  [
   "様式－9 指示例　発議者・発議事項",
   47,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=47",
   10,
   "この指示を出したのは誰かな？　発議者と発議事項の欄をセットで見よう。"
  ],
  [
   "様式－9 指示例　処理・回答",
   47,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=47",
   10,
   "指示への回答はどこに残るかな。処理・回答欄までたどろう。"
  ],
  [
   "3－1 工事打合せ簿　目的と指示",
   43,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=43",
   10,
   "打合せ簿で何を伝える？　ここでは「指示」の使い方を探してみよう。"
  ],
  [
   "3－1（1）5）提示と打合せ簿",
   44,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=44",
   10,
   "資料を提示するとき、打合せ簿はどう扱うかな。該当する条件を読もう。"
  ],
  [
   "（5）工事書類の様式と情報共有システム",
   46,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=46",
   10,
   "この様式は情報共有システムでどう扱う？　対象の書類を確認してね。"
  ],
  [
   "改訂概要　参照する条番号の注記",
   5,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=5",
   10,
   "マニュアルが参照する仕様書の版と、契約で使う版の条番号を見比べよう。"
  ],
  [
   "運用上の注意 1　適用範囲",
   6,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=6",
   10,
   "この工事がマニュアルの対象に入るか、運用上の注意から見てね。"
  ],
  [
   "2－1 施工計画書　記載項目",
   16,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=16",
   10,
   "手元の施工計画書の見出しを、記載項目の一覧に重ねてみよう。"
  ],
  [
   "2－1 変更箇所の抜粋",
   17,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=17",
   10,
   "どこを変更したかな？　変更箇所を抜き出す場合の扱いを確認しよう。"
  ],
  [
   "（7）3）使用予定機械・4）仮設備",
   21,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=21",
   10,
   "現場に入る機械と、一時的に設ける設備。それぞれの欄を見てね。"
  ],
  [
   "（6）主要資材　異形棒鋼の記載例",
   20,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000940986.pdf#page=20",
   10,
   "目の前の鉄筋を主要資材の表で探すつもりで、異形棒鋼の記載例を読もう。"
  ],
  [
   "1-1-1-2 第17項　協議",
   3,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=3",
   3,
   "誰と誰が、何について協議するかな。まず用語の定義を確認しよう。"
  ],
  [
   "3-1-1-4 第1項　立会依頼書",
   2,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=2",
   3,
   "立会いをお願いする作業はいつかな。依頼書に関する条件を見よう。"
  ],
  [
   "1-1-1-31 第13項　安全教育・訓練等の記録",
   23,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=23",
   3,
   "安全教育の実施後に残す記録と、見せる場面を読み分けてね。"
  ],
  [
   "10-1-10-3 第1項　水路勾配",
   7,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=7",
   3,
   "側溝の底をたどってみよう。設計の勾配が取りにくいときの協議先を探そう。"
  ],
  [
   "1-1-1-24 第1・2項　完成通知と検査要件",
   17,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=17",
   3,
   "完成を知らせる前に、検査を受けるための要件を一つずつ確かめよう。"
  ],
  [
   "3-1-1-9 第1項　提出書類",
   8,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=8",
   3,
   "この書類には決まった様式があるかな。定めがない場合の扱いも読んでね。"
  ]
 ],
 "assessmentSources": [
  [
   "第一条第7号（公共土木施設）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_1",
   1,
   "町道の路肩が欠けた例だよ。道路の附属物には、括弧の中で条件が付いているね。"
  ],
  [
   "第五条第1項（災害報告）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_5",
   1,
   "この道の維持管理者は誰かな？　市町村長の報告先と、指定都市の場合を読み分けよう。"
  ],
  [
   "第四条第1項（災害状況報告の様式）",
   "412M50004800014_20240401_506M60000800051",
   "https://laws.e-gov.go.jp/law/412M50004800014#Mp-At_4",
   1,
   "被災した施設の種類を見て、災害状況の報告に使う様式をたどろう。"
  ],
  [
   "第二条第2項（定義）",
   "326AC0000000097_20240401_505AC0000000036",
   "https://laws.e-gov.go.jp/law/326AC0000000097#Mp-At_2",
   1,
   "元の形に戻せないとき、何を復旧するのかな。第2項の括弧の中を読もう。"
  ],
  [
   "第五条第1項（国庫負担申請）",
   "412M50004800014_20240401_506M60000800051",
   "https://laws.e-gov.go.jp/law/412M50004800014#Mp-At_5",
   1,
   "目論見書は様式第二、設計書は様式第三。書類名と様式番号を合わせよう。"
  ],
  [
   "第五条第2項（国庫負担申請）",
   "412M50004800014_20240401_506M60000800051",
   "https://laws.e-gov.go.jp/law/412M50004800014#Mp-At_5",
   1,
   "平面図で被災区間を、横断面図で断面を見よう。どちらも設計書の添付書類に挙がっているね。"
  ],
  [
   "第六条第2項（国庫負担申請）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_6",
   1,
   "申請の前に、設計単価と歩掛について誰と協議するのか、条文の続きを読もう。"
  ],
  [
   "第六条第3項（国庫負担申請）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_6",
   1,
   "市町村長が主務大臣に書類を出すとき、途中で誰を経由するかな？"
  ],
  [
   "第五条第2項（災害報告）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_5",
   1,
   "ここは報告を受けた知事の番。取りまとめた後の報告先をたどってね。"
  ],
  [
   "第二条第3項（定義）",
   "326AC0000000097_20240401_505AC0000000036",
   "https://laws.e-gov.go.jp/law/326AC0000000097#Mp-At_2",
   1,
   "原形に戻すのが著しく困難、または不適当な場合だよ。第2項の「不可能」と比べよう。"
  ],
  [
   "第六条第1項（国庫負担申請）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_6",
   1,
   "事業費の決定を申請するのは誰かな。目論見書と設計書を添える箇所を見よう。"
  ],
  [
   "第七条第1項（災害復旧事業費の決定）",
   "326AC0000000097_20240401_505AC0000000036",
   "https://laws.e-gov.go.jp/law/326AC0000000097#Mp-At_7",
   1,
   "提出した資料のほかに、実地調査の結果がどう扱われるか見よう。"
  ],
  [
   "第六条の二第1項（災害復旧事業費の決定通知）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_6_2",
   1,
   "決定の通知は誰に届く？　都道府県・指定都市・市町村で行き先を分けてたどろう。"
  ],
  [
   "第六条の二第2項（災害復旧事業費の決定通知）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_6_2",
   1,
   "市町村の事業で、知事が決定通知を受け取った後の流れを読もう。"
  ],
  [
   "第二条第1項（定義）",
   "326AC0000000097_20240401_505AC0000000036",
   "https://laws.e-gov.go.jp/law/326AC0000000097#Mp-At_2",
   1,
   "被害を起こした自然現象は何かな。法律でいう「災害」の定義から見てね。"
  ],
  [
   "第三条第1項（国庫負担）",
   "326AC0000000097_20240401_505AC0000000036",
   "https://laws.e-gov.go.jp/law/326AC0000000097#Mp-At_3",
   1,
   "この施設を維持管理するのは誰？　国が費用を負担する条件を順に確かめよう。"
  ],
  [
   "第六条第1項（適用除外）",
   "326AC0000000097_20240401_505AC0000000036",
   "https://laws.e-gov.go.jp/law/326AC0000000097#Mp-At_6",
   1,
   "金額だけで決めないでね。適用しない事業が各号に分かれているよ。"
  ],
  [
   "第三条第1項（小規模な施設）",
   "412M50004800014_20240401_506M60000800051",
   "https://laws.e-gov.go.jp/law/412M50004800014#Mp-At_3",
   1,
   "「小規模な施設」の中身は何だろう。施設ごとに条件を探してね。"
  ],
  [
   "第一条第1項（道路の附属物）",
   "412M50004800014_20240401_506M60000800051",
   "https://laws.e-gov.go.jp/law/412M50004800014#Mp-At_1",
   1,
   "道に付いているこの設備は、指定された附属物のどれに当たるかな？"
  ],
  [
   "第十五条第1項（権限の委任）",
   "326AC0000000097_20240401_505AC0000000036",
   "https://laws.e-gov.go.jp/law/326AC0000000097#Mp-At_15",
   1,
   "主務大臣の権限のうち、どこまで委任できるか。政令へのつながりを見よう。"
  ],
  [
   "第十五条第2項（権限の委任）",
   "326CO0000000107_20240401_506CO0000000102",
   "https://laws.e-gov.go.jp/law/326CO0000000107#Mp-At_15",
   1,
   "この施設と工事費の決定が、委任される権限の範囲に入るかを見よう。"
  ],
  [
   "第十五条第1項（権限の委任）",
   "412M50004800014_20240401_506M60000800051",
   "https://laws.e-gov.go.jp/law/412M50004800014#Mp-At_15",
   1,
   "「おおむね」の付く金額と、ただし書の除外条件をセットで読もう。"
  ]
 ],
 "assessmentForms": [
  [
   "第二表　市町村長の災害報告書",
   3,
   "https://laws.e-gov.go.jp/law/412M50004800014?occasion_date=20240401#Mp-At_4",
   7,
   "この町の例は第二表です。市町村長と都道府県知事の表示を見てから、次の赤枠で「道路」の行を確認しましょう。"
  ],
  [
   "第一表（1）総括",
   1,
   "https://laws.e-gov.go.jp/law/412M50004800014?occasion_date=20240401#Mp-At_4",
   7,
   "第一表の総括です。第二表と宛先・報告者を見比べましょう。"
  ],
  [
   "市町村別内訳表・災害原因",
   2,
   "https://laws.e-gov.go.jp/law/412M50004800014?occasion_date=20240401#Mp-At_4",
   7,
   "この頁の上には市町村別内訳表と災害原因の欄があります。"
  ],
  [
   "目論見書",
   1,
   "https://laws.e-gov.go.jp/law/412M50004800014?occasion_date=20240401#Mp-At_5",
   7,
   "上の表と下の備考を対にして見ます。路線名などの記載は備考2にもあります。"
  ],
  [
   "第一表　設計書",
   1,
   "https://laws.e-gov.go.jp/law/412M50004800014?occasion_date=20240401#Mp-At_5",
   7,
   "路線名、施行位置、下段の「被災原因その他」の欄を探しましょう。第三表の下に備考があります。"
  ],
  [
   "第二表　工事費総括表",
   2,
   "https://laws.e-gov.go.jp/law/412M50004800014?occasion_date=20240401#Mp-At_5",
   7,
   "工事費総括表にある「応急工事費」と、次の第三表を見比べましょう。"
  ],
  [
   "第三表　応急工事費内訳表・備考",
   3,
   "https://laws.e-gov.go.jp/law/412M50004800014?occasion_date=20240401#Mp-At_5",
   7,
   "第一表の欄については備考1・2を確認。備考3には、第二表と第三表の記載方法や添付書類は別に定めるとあります。"
  ]
 ],
 "stageSources": [
  [
   "3-1-1-4 第6項　段階確認",
   2,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=2",
   3,
   "次の作業で隠れるのはどこ？　確認を受ける段階とその手続をたどろう。"
  ],
  [
   "表3-1-1　重要構造物",
   4,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=4",
   3,
   "手元の構造物は表のどの行かな。重要構造物の対象を確かめよう。"
  ],
  [
   "第7項・表3-1-1　机上と一覧表",
   3,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=3",
   3,
   "机上で確認する場合の条件と、一覧表の確認時期を分けて見よう。"
  ],
  [
   "1-3-7-4 第2・3項　かぶりと組立て",
   69,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=69",
   3,
   "鉄筋の外側から、コンクリートの表面まで。かぶりと組立ての条文を見よう。"
  ],
  [
   "1-3-7-4 枝番1　平均間隔・かぶり",
   17,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=17",
   4,
   "平均間隔とかぶりの行だよ。重要構造物と主鉄筋の条件に注目しよう。"
  ],
  [
   "その他　配筋",
   74,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=74",
   4,
   "「その他」の配筋はどこを撮るかな。表の区分と撮影項目を一緒に見てね。"
  ],
  [
   "2-4　撮影の省略",
   4,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=4",
   4,
   "撮影を省略できる条件は何かな。省略する前に対象を読み取ろう。"
  ],
  [
   "10-3-8-9 枝番1　Ｉ型・Ｔ型",
   65,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=65",
   4,
   "手元の部材はＩ型かな、Ｔ型かな？　撮影対象の行を確かめよう。"
  ],
  [
   "2-7　不可視部分と見取り図",
   4,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=4",
   4,
   "隠れてしまう箇所を、写真と見取り図でどう対応させるか確認しよう。"
  ],
  [
   "2-1・2-2　頻度と小黒板",
   3,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=3",
   4,
   "いつ撮るかは撮影頻度、何を写し込むかは小黒板の項目で見よう。"
  ],
  [
   "3　写真原本の整理提出",
   5,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=5",
   4,
   "撮った後の写真をどう整理し、原本をどう提出するか見よう。"
  ],
  [
   "1-1-1-27 第8項　記録と関係書類",
   20,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941508.pdf#page=20",
   3,
   "現場で記録した内容と、保管する関係書類を照らそう。"
  ],
  [
   "10-3-8-1 第1項　鋼製橋脚工",
   31,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=31",
   3,
   "今見ているのは鋼製橋脚のどの部分かな。工種の適用範囲を確認しよう。"
  ],
  [
   "10-3-8-1 第2項・10-3-8-9",
   32,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941515.pdf#page=32",
   3,
   "鋼製橋脚工の本文から、参照先の条項へ進もう。"
  ],
  [
   "1-1・1-2　適用範囲と写真の分類",
   3,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=3",
   4,
   "作業のどの場面の写真かな。適用範囲と写真の分類を確認しよう。"
  ],
  [
   "2-3・2-5　3次元計測と写真編集",
   4,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941475.pdf#page=4",
   4,
   "3次元計測を用いる場合と、写真編集の扱いは別々に読んでね。"
  ],
  [
   "3-1-1-3（2）　現場技術員の権限",
   2,
   "https://www.ktr.mlit.go.jp/ktr_content/content/000941510.pdf#page=2",
   3,
   "現場技術員ができることはどこまで？　監督職員との役割の違いを確認しよう。"
  ]
 ],
 "costGuideSources": [
  [
   "第2 請負工事費の構成",
   2,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=2",
   11,
   "設計書のこの費用はどこに入る？　構成図の枝をたどろう。"
  ],
  [
   "第3 1（1）材料費",
   2,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=2",
   11,
   "現場で使う材料の費用だよ。材料費に含まれる範囲を見よう。"
  ],
  [
   "第3 1 直接工事費",
   2,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=2",
   11,
   "材料費・労務費・直接経費。直接工事費の内訳を順に読もう。"
  ],
  [
   "第3 2（1）エ 安全費",
   3,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=3",
   11,
   "ここは共通仮設費の安全費だよ。現場に設ける設備を思い浮かべてね。"
  ],
  [
   "第3 2（2）イ 安全訓練等に要する費用",
   3,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=3",
   11,
   "安全訓練にかかる費用を、現場管理費の中で探してみよう。"
  ],
  [
   "第3 3 一般管理費等",
   4,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=4",
   11,
   "工事原価から離れて、一般管理費等の内訳を見てね。"
  ],
  [
   "第3 4 消費税等相当額",
   5,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=5",
   11,
   "消費税等相当額は何をもとに計算するかな。費目の名前まで読もう。"
  ],
  [
   "第4 運用・第5 特例・附則",
   5,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=5",
   11,
   "この積算に使う前に、運用と特例、それに附則の時期を確認しよう。"
  ],
  [
   "国官技第454号 附則",
   1,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=1",
   11,
   "設計書と通知の附則を照らして、適用する時期を確認しよう。"
  ],
  [
   "第1 目的",
   2,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=2",
   11,
   "この積算要領がどの工事を対象にしているか、目的から確かめよう。"
  ],
  [
   "第3 2 間接工事費",
   3,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=3",
   11,
   "間接工事費の中で、共通仮設費と現場管理費を見分けよう。"
  ],
  [
   "第3 2（1）ア 運搬費",
   3,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=3",
   11,
   "何を運ぶ費用かな。共通仮設費の運搬費に挙がる対象を見よう。"
  ],
  [
   "第3 1（2）労務費・（3）直接経費",
   2,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=2",
   11,
   "人の作業にかかる費用と、直接経費に含まれるものを読み分けよう。"
  ],
  [
   "第3 2（1）キ 営繕費",
   3,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=3",
   11,
   "現場の仮設の建物を思い浮かべて、営繕費の項目を見よう。"
  ],
  [
   "第3 3（2）付加利益",
   5,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=5",
   11,
   "一般管理費等のうち、付加利益が何を含むかをたどってね。"
  ]
 ],
 "pavingSources": [
  [
   "第3編 1.3　1 適用・2 数量算出項目",
   313,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=313",
   11,
   "舗装のどの層を数える？　対象になる工種と数量算出項目を見よう。"
  ],
  [
   "第1編 1.2　数量計算方法",
   11,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=11",
   11,
   "道路を上から見た形を思い浮かべて。数量の計算方法を選ぶ条件は何かな？"
  ],
  [
   "第3編 1.3　3（1）表層の単位・区分",
   313,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=313",
   11,
   "表層の行だよ。面積をどんな単位で、どの区分に分けるか確認しよう。"
  ],
  [
   "第3編 1.3　3（3）平均幅員区分",
   314,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=314",
   11,
   "幅が途中で変わる道路。平均幅員をどの区分に当てはめるか読もう。"
  ],
  [
   "第3編 1.3　3（2）仕上り厚・構成例",
   314,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=314",
   11,
   "表層の仕上り厚と、舗装全体の厚さを断面で見分けよう。"
  ],
  [
   "第1編 1.3　控除しないもの・12番",
   12,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=12",
   11,
   "舗装面の中に占める部分をすべて引くのかな？　12番の条件を確かめよう。"
  ],
  [
   "第1編 1.6 別表－1　表層の単位と数位",
   20,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=20",
   11,
   "設計書の表層の行で、面積をどう表示するか確認しよう。"
  ],
  [
   "第1 目的・第2 請負工事費の構成",
   2,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=2",
   11,
   "この舗装の費用は構成図のどこに入る？　要領の対象も見てね。"
  ],
  [
   "第3　1 直接工事費",
   2,
   "https://www.mlit.go.jp/tec/content/001984592.pdf#page=2",
   11,
   "舗装の材料や作業にかかる費用。直接工事費の内訳で探そう。"
  ],
  [
   "第1編 1.6　設計表示単位及び数位",
   14,
   "https://www.cgr.mlit.go.jp/techserv/documents/03/R8_sansyutsuyouryou.pdf#page=14",
   11,
   "算出した面積を設計書に移すとき、表示する桁を確認してね。"
  ]
 ],
 "recordSources": [
  [
   "TEC-FORCE　公共土木施設の被災状況の調査",
   16,
   "",
   7,
   "調査位置と写真は同じ被災箇所かな。TEC-FORCEの調査結果で照らしてみよう。"
  ],
  [
   "事例①　ドローン空撮写真や測量結果の査定資料への利用",
   30,
   "",
   7,
   "上空からの写真と測量結果を、どんな査定資料に生かしたか。事例①で見よう。"
  ]
 ],
 "bankSources": [
  [
   "1　本書の対象",
   6,
   "",
   7,
   "この川を管理するのは誰かな。手引きが対象にする中小河川か、最初に確認しよう。"
  ],
  [
   "1　応急工事の用語",
   7,
   "",
   7,
   "ここで扱う応急仮工事の意味を、手引きの用語で確かめよう。"
  ],
  [
   "2　被災状況",
   12,
   "",
   7,
   "護岸が崩れた範囲を見よう。どの程度の被災かを考える欄だよ。"
  ],
  [
   "2　現地・背後地",
   12,
   "",
   7,
   "護岸のすぐ後ろに何がある？　背後地がどう使われているかも見よう。"
  ],
  [
   "2　施工前の記録",
   12,
   "",
   7,
   "工事を始めると隠れる被災状況。写真や動画に何を残すか、ここで見よう。"
  ],
  [
   "2　着手と災害査定",
   8,
   "",
   7,
   "査定の前に着手する場合の話だよ。対象と条件を本文で確かめてね。"
  ],
  [
   "2　応急対応の流れ",
   11,
   "",
   7,
   "応急工事の必要性をどの段階で考えるかな。図の分岐をたどろう。"
  ],
  [
   "2　工法の選定",
   14,
   "",
   7,
   "現地にどう入る？　進入路や使える用地も工法を考える手がかりだよ。"
  ],
  [
   "3　工法③の例",
   23,
   "",
   7,
   "工法③で何が流れ出すのを防ぐのかな。護岸の背面の土に注目してね。"
  ],
  [
   "3　工法③の断面図",
   23,
   "",
   7,
   "断面のどこに吸出し防止材がある？　川側と土の側を見分けよう。"
  ],
  [
   "2　点検・監視",
   18,
   "",
   7,
   "応急工事の後も、どのように監視を続けるか。危機管理の体制を見てね。"
  ],
  [
   "参考資料　監視・点検",
   44,
   "",
   7,
   "監視・点検をどう計画するか、参考資料の項目を現地と見比べよう。"
  ]
 ]
}
 window.paperAdvice=(key,n)=>{
  const r=window[key]?.[n],item=sources[key]?.[n]
  if(!r||!item)return
  const [heading,page,url,kind,note]=item
  if(Array.isArray(r)?r[3]!==heading||r[0]!==page:r.heading!==heading||(r.revision||r.page)!==page||r.url!==url)return
  return {kind,note,who:r.note?.split('　')[0]||(+n%2?'ゲン':'ツギ')}
 }
})()
