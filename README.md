# FROGS Vibe Coding Starter

2026年7月12日のVibe Coding研修で使う、参加者向けのスターターです。

午前はこのフォルダで「Codexに頼む → ブラウザで確認する → 公開する」を練習し、午後は同じページを自分のPublic MVPへ育てます。Node.js、npm、GitHubアカウントは必要ありません。

## 今日使うもの

- ChatGPTデスクトップアプリ（最新版）
- ChatGPTアカウント
- Chrome、Edge、Safariなどのブラウザ
- Cloudflareアカウント（公開時に使用）
- このスターター一式

> Chromebook、タブレット、アプリをインストールできないPCを使っている場合は、研修開始時に講師へ知らせてください。

## 1. スターターを受け取る

GitHubアカウントは不要です。

1. [スターターのページ](https://github.com/tsuhha/frogs-vibecoding-starter)をブラウザで開きます。
2. 緑色の **Code** を押します。
3. **Download ZIP** を押します。
4. ダウンロードしたZIPを展開します。
5. 展開したフォルダを、デスクトップなど見つけやすい場所へ移動します。

フォルダ名を変える場合は、本名ではなく参加者コードを使ってください。例：`participant-01`

## 2. ChatGPT Codexで開く

1. ChatGPTデスクトップアプリを開いてログインします。
2. 画面左上のモードメニューを開き、**Codex** を選びます。
3. ローカルフォルダを開き、このスターターの一番外側のフォルダを選びます。

選ぶのは、`README.md`、`START_HERE.md`、`AGENTS.md`、`site` が見えるフォルダです。`site`だけを選ばないでください。

最初に、次の文章をCodexへ送ります。

```text
このフォルダの構成と、siteのページがどう動くかを、初めてWeb制作をする人にも分かる言葉で説明してください。
まだファイルは変更しないでください。
```

現在のChatGPTデスクトップアプリでは、Codexをモードとして選び、ローカルフォルダやリポジトリを開けます。画面構成が少し違う場合は、講師の共有画面に合わせてください。

- [ChatGPTデスクトップ版クイックスタート（OpenAI公式）](https://learn.chatgpt.com/docs/quickstart)

## 3. 午前の練習：タイトルと色を変える

次の文章の `〇〇` と色を、自分の案に置き換えてCodexへ送ります。

```text
siteの一番大きなタイトルを「〇〇」に変えてください。
アクセントカラーを #2F80ED に変えてください。
まず変更するファイルを説明し、そのあと最小限の変更をしてください。
```

変更点は次の2か所にまとまっています。

- タイトル：`site/index.html`
- アクセントカラー：`site/styles.css` 冒頭の `--accent`

## 4. ブラウザで確認する

1. フォルダの中にある `site` を開きます。
2. `index.html` をダブルクリックします。
3. ブラウザにページが表示されたら成功です。
4. Codexが変更した後は、ブラウザを再読み込みします。
   - Windows：`Ctrl + R`
   - Mac：`command + R`

このサイトはファイルを直接開いて動きます。ターミナルの起動やインストール作業は不要です。

## 5. 公開前に確認する

公開前に、次の文章をCodexへ送ります。この時点では公開操作をさせません。

```text
Cloudflare Pagesに公開する前の確認をしてください。
個人情報、秘密情報、見せてはいけない文言がないか確認し、公開するフォルダを教えてください。
まだ公開は実行しないでください。
```

公開してよい内容だけになっていることを、自分の目でも確認します。

- 本名、学校名、メールアドレス、電話番号、住所、顔写真を入れない
- パスワード、APIキー、秘密のURLを入れない
- Cloudflareのプロジェクト名にも本名を使わない

## 6. Cloudflare Pagesへ公開する

Cloudflareの画面へ **`site`フォルダ** をドラッグ＆ドロップします。スターターの一番外側のフォルダではありません。

1. [Cloudflare Dashboard](https://dash.cloudflare.com/)へログインします。
2. **Workers & Pages** を開きます。
3. **Create application → Get started → Drag and drop your files** を選びます。
4. 本名を含まないプロジェクト名を入力します。例：`participant-01-idea`
5. このスターター内の **`site`フォルダ** をアップロード欄へドラッグします。
6. **Deploy site** を押します。
7. 発行された `pages.dev` のURLを開き、タイトルと色を確認します。

Cloudflareの公式手順でも、Drag and dropではフォルダまたはZIPを直接アップロードできます。

- [Direct Upload（Cloudflare公式）](https://developers.cloudflare.com/pages/get-started/direct-upload/)

### 2回目以降の更新

1. Codexで変更し、先にローカルのブラウザで確認します。
2. Cloudflareで自分のPagesプロジェクトを開きます。
3. **Create a new deployment** を選びます。
4. Productionへの公開を選び、もう一度 `site`フォルダをアップロードします。
5. **Save and Deploy** を押し、同じ公開URLを再読み込みします。

## フォルダ構成

```text
frogs-vibecoding-starter/
├── README.md          # 詳しい使い方
├── START_HERE.md      # 当日の短いチェックリスト
├── AGENTS.md          # Codexが守るルール
└── site/              # 公開するのはこのフォルダ
    ├── index.html     # ページの内容
    ├── styles.css     # 見た目とアクセントカラー
    └── script.js      # ボタンの動き
```

## 困ったとき

Codexへ次の形で状況を伝えてください。

```text
期待したこと：
実際に起きたこと：
画面に出ているメッセージ：
直前に依頼したこと：
試したこと：

原因候補と、初心者でも試せる確認手順を順番に教えてください。
勝手に大きな変更はしないでください。
```

研修中に講師へ相談するときは、`OS / 止まった手順 / 画面のメッセージ全文` の3つを送ってください。

## このスターターの範囲

- HTML / CSS / JavaScriptだけで動きます。
- 外部API、ログイン、データ保存、個人情報入力は使っていません。
- ボタンを押した結果は、そのブラウザ画面の中だけで変わります。再読み込みすると元に戻ります。
- Cloudflare PagesのDrag and drop公開では、`site`をそのままアップロードします。
