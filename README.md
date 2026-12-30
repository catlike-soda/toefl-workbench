# TOEFL 5.0 Prep Workbench（托福备战工作台）

2026年改訂版 TOEFL（1.0–6.0 スケール・アダプティブ方式）の対策用ローカル Web ワークベンチです。  
**東京大学出願（総合スコア 5.0 目標・セクション別足切りなし）**に向けて、模試データの分析から語彙・スペル対策までを一元管理できます。

## 主な機能

- **総合ダッシュボード & 60日／90日判定トラッカー**
  - ベースライン模試および直近3回の重点模試の推移をグラフ化し、受験時期（60日短期集中／90日計画）の判断をサポート。
  - 4技能の配分をシミュレーションできる「総合 5.0 計算機（4技能合計 19.0 以上で 5.0 到達）」を搭載。
- **初回模試の詳細診断**
  - Reading / Listening のアダプティブ分岐（Hard / Easy モジュール）分析、設問タイプ別正答率・解答時間の可視化。
  - Writing（Build a Sentence / Email / Academic Discussion）の誤答分析と 5.0 レベルの改善例。
- **セクション別スコアアップ・ロードマップ**
  - Reading / Listening / Writing / Speaking ごとの優先度付きチェックリスト（進捗はブラウザの `localStorage` に自動保存）。
- **重点単語帳（Vocab Vault）**
  - 模試で間違えた単語や頻出学術語をカード形式で管理。
  - ブラウザ標準の Web Speech API によるアメリカ英語音声再生、TOEFL 形式の例文・和訳/中訳、日本語/中国語訳のぼかし自習モードに対応。
- **穴埋めスペル訓練（Complete the Words 実践ラボ）**
  - 2026年改訂版 TOEFL の `Complete the Words` 形式（前半の文字を提示し後半をスペル入力）を再現。
  - **単問モード**・**短文モード**（過去の誤答 50% ＋ 5.0 レベル学術語 50%、2分30秒タイマー付き）の2種類を搭載。
  - オープンソース学術語彙リスト **NAWL (CC BY-SA 4.0)** および **Coxhead AWL** をベースに構築し、外部 CSV / TXT / JSON 語彙リストのインポートにも対応。

## 使い方

ビルド不要の静的サイトです。リポジトリをクローンまたはダウンロード後、`index.html` をそのままブラウザで開くだけで利用できます。

```bash
git clone https://github.com/catlike-soda/toefl-workbench.git
cd toefl-workbench
# index.html をブラウザで開く
```

データはすべてお使いのブラウザ内（`localStorage`）に保存され、ヘッダーの「导出备份 / 导入」ボタンから JSON 形式でバックアップ・復元できます。

## オープンソース語彙データ出典

- **NAWL (New Academic Word List)** — Browne, Culligan & Phillips ([CC BY-SA 4.0](https://www.newgeneralservicelist.com/nawl-new-academic-word-list))
- **AWL (Academic Word List)** — Averil Coxhead ([machine_readable_wordlists](https://github.com/lpmi-13/machine_readable_wordlists))
