# TOEFL 5.0 Prep Workbench（托福备战工作台）

2026年改訂版 TOEFL（1.0–6.0 スケール・アダプティブ方式）の対策用ローカル Web ワークベンチです。  
**東京大学出願（総合スコア 5.0 目標・セクション別足切りなし）**に向けて、模試データの分析・受験時期の意思決定・語彙とスペル対策を一元管理できます。

---

## 画面プレビュー

### 1. 総合ダッシュボード & 60日／90日判定トラッカー
初回模試（Mock #0）の診断結果、今後の重点模試 3 回の進捗スロット、スコア推移グラフ、および東京大学 5.0 配分シミュレーターを一画面で確認できます。

![総合ダッシュボード](docs/screenshots/overview.png)

### 2. 重点単語帳（発音再生・TOEFL 例文付き）
模試で間違えた単語や頻出学術語をカード形式で整理。アメリカ英語の音声再生ボタン、TOEFL 形式の例文、訳をぼかして復習できる自習モードを搭載しています。

![重点単語帳](docs/screenshots/vocab.png)

### 3. 穴埋めスペル訓練（Complete the Words 実践ラボ）
2026年改訂版 TOEFL Reading の `Complete the Words` を 1:1 で再現。過去の誤答 50% ＋ オープンソース学術語（NAWL / AWL 5.0 基準）50% を組み合わせた短文演習と単問演習に対応し、2分30秒の実戦タイマー付きで練習できます。

![穴埋めスペル訓練](docs/screenshots/ctest-passage.png)

---

## 主な機能

- **総合ダッシュボード & 60日／90日判定トラッカー**：ベースライン模試と直近 3 回の模試成績から、60日短期集中／90日計画を自動判定。4技能合計 19.0 以上（平均 4.75 → 5.0）の配分シミュレーションにも対応。
- **初回模試の詳細診断**：Reading / Listening のアダプティブ分岐（Hard / Easy モジュール）分析、設問別正答率・解答時間、Writing（Build a Sentence / Email / Academic Discussion）の添削と 5.0 改善例。
- **セクション別スコアアップ・ロードマップ**：4技能ごとの優先度付きアクションチェックリスト。
- **重点単語帳（Vocab Vault）**：Web Speech API によるアメリカ英語発音、TOEFL 例文・訳、スター／習得済み管理、検索・フィルタ、自習用ぼかしモード。
- **穴埋めスペル訓練（C-Test Lab）**：単問モード・短文モードの切り替え、ヒント機能、誤答の単語帳ワンクリック登録、外部 CSV / TXT / JSON 語彙リストのインポート対応。

## 使い方

ビルド不要の静的サイトです。リポジトリをクローン後、`index.html` をブラウザで開くだけですぐに使えます。

```bash
git clone https://github.com/catlike-soda/toefl-workbench.git
cd toefl-workbench
# index.html をブラウザで開く
```

データはすべてお使いのブラウザ内（`localStorage`）に自動保存され、ヘッダーの「导出备份 / 导入」から JSON 形式でバックアップ・復元できます。

## オープンソース語彙データ出典

- **NAWL (New Academic Word List)** — Browne, Culligan & Phillips ([CC BY-SA 4.0](https://www.newgeneralservicelist.com/nawl-new-academic-word-list))
- **AWL (Academic Word List)** — Averil Coxhead ([machine_readable_wordlists](https://github.com/lpmi-13/machine_readable_wordlists))
