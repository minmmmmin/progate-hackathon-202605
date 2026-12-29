# 文化祭スタンプラリー

<img src="public/images/ogp.png" alt="メガホンのスタンプ" width="140" />

**リアルタイムの混雑状況がわかる、文化祭のためのデジタルスタンプラリー**

🏆 [Progateハッカソン 2026.05](https://progate.connpass.com/event/390889/) **優秀賞**

- アプリ: https://progate-hackathon-202605.vercel.app
- 作品紹介（Topa'z）: https://topaz.dev/projects/f500f908b5e720895067

## どんなアプリ？

模擬店や展示に置かれた QR コードをスマホで読み取り、スタンプを集めながら文化祭を回るアプリです。来場者はログインなしですぐに使えます。

「どのブースに行けばいいかわからない」「人気のブースに人が集中してしまう」という文化祭の悩みを、スタンプラリーと混雑状況の見える化で解決することを目指しました。

## 主な機能

### 来場者向け

- **QR スキャン**: ブラウザのカメラで QR を読み取ってスタンプを獲得
- **スタンプ帳**: 集めたスタンプと達成状況を表示
- **混雑状況**: ブースごとの混み具合を表示
- **おすすめスポット**: 空いているブースを提案

### 運営向け（管理画面）

- **スポット管理**: ブースの登録・編集・削除
- **QR ポスター**: デザイン済みの QR ポスターを発行し、そのまま印刷
- **混雑状況の確認**: ブースごとの混み具合を一覧で確認

## 工夫したところ

- **スキャン履歴から混雑を推定**: 専用のセンサーや手入力に頼らず、直近 120 分のスキャン数から混み具合を算出
- **自動で最新の状況に更新**: SWR で 30 秒ごとに再取得し、混雑状況を画面に反映
- **ログイン不要**: 初回アクセス時に匿名のユーザー ID を発行し、初めての人でもすぐ参加できる
- **連続スキャンの防止**: 同じブースは 5 分間、再スキャンできない
- **型の共有**: Zod のスキーマから API の型とドキュメントを作り、画面と API の認識のずれを防止

## 使用技術

| 分類           | 技術                                                          |
| -------------- | ------------------------------------------------------------- |
| フロントエンド | Next.js 16 / React 19 / TypeScript / Tailwind CSS 4 / daisyUI |
| API            | Hono / Zod OpenAPI / Scalar                                   |
| データベース等 | Supabase（Database / Auth / Storage）                         |
| QR コード      | html5-qrcode（読み取り） / qrcode.react（生成）               |
| 公開           | Vercel                                                        |

API ドキュメントは [/api/reference](https://progate-hackathon-202605.vercel.app/api/reference) で見られます。

## チーム

[さくぱん](https://topaz.dev/saku_pan) / [min](https://topaz.dev/minmmmin) / [もみじゅ](https://topaz.dev/momijyu) / [kazari4](https://topaz.dev/kazari4)

## ローカルでの起動

1. 依存パッケージをインストールする

   ```bash
   npm install
   ```

2. `.env.local` を作り、次の環境変数を設定する

   | 変数名                          | 内容                                                   |
   | ------------------------------- | ------------------------------------------------------ |
   | `NEXT_PUBLIC_SUPABASE_URL`      | Supabase プロジェクトの URL                            |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase の公開用キー                                  |
   | `SUPABASE_SERVICE_ROLE_KEY`     | Supabase の管理用キー（公開しない）                    |
   | `ADMIN_EMAILS`                  | 管理画面で編集できる人のメールアドレス（カンマ区切り） |

3. 開発サーバーを起動し、http://localhost:3000 を開く

   ```bash
   npm run dev
   ```

テーブルの定義は [sql/create.sql](sql/create.sql) にあります。

## 開発ルール

ブランチ運用・コミット・PR のルールは [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。
