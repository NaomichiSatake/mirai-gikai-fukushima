# みらい議会＠福島市

[郡山市版](https://github.com/NaomichiSatake/mirai-gikai-koriyama)から派生した非公式サイトです。[福島市議会の審議結果](https://www.city.fukushima.fukushima.jp/gikai/gian/2/index.html)の令和8年2月3日緊急会議、3月・6月・9月定例会議の議案第1〜118号を収録。提出議案資料と審議結果をもとに説明を掲載しています。個別の詳細が不明な場合は件名の範囲で説明しています。

データは web/src/features/bills/shared/fukushima-bills.json に静的に保存しています。公開時にはライセンスを確認し、対応するソースコードを公開してください。

## ローカルで確認

Node.js 24 と pnpm 11 を使います。

```sh
pnpm install --frozen-lockfile
pnpm --filter web dev
```

開発サーバーは `http://localhost:3002` です。`pnpm --filter web build` で静的ファイルを `web/out` に出力します。Supabase や AI サービスの設定は不要です。

## Vercelの設定

リポジトリ直下からのデプロイにはルートの vercel.json を使用します。Node.js 24.x、Framework Preset は Other を選択します。派生版ではソースURLを変更してください。以下は web ディレクトリからデプロイする場合の手順です。

福島市版の GitHub リポジトリを新規 Vercel プロジェクト `mirai-gikai-fukushima` に取り込みます。Root Directory は `web`、Framework Preset は Other（静的配信）、Node.js Version は 24.x です。モノレポ内の共有パッケージを読み込めるよう、Root Directory の外のソースをビルドに含めます。

ビルドコマンドと出力先は `web/vercel.json` にあります。本番環境の `NEXT_PUBLIC_SOURCE_REPOSITORY` には実際にデプロイする福島市版の公開ソースリポジトリ URL を指定します。公開 URL を明示する場合は `NEXT_PUBLIC_WEB_URL` を設定します。

