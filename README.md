# FORMINA — Website

株式会社FORMINA のコーポレート／ポートフォリオサイト。

- 公開URL: https://formina-interior-work.onrender.com
- 配置先: Render Static Site
- ソースコード: https://github.com/mp42000/formina-interior-work
- 主なファイル: `index.html`, `styles.css`, `instagram.css`, `app.js`, `assets/`
- 現在の公開版: **v0.3.0**（2026-12-07）

## バージョン管理の運用

- `main`: 今後の修正を保存する作業ブランチ。Render の自動デプロイ対象。
- `release/v0.1.0`: 初稿の保存用ブランチ。将来の編集でも初稿を取り出せます。
- `CHANGELOG.md`: バージョンごとの主な変更点を記録。
- 以後は修正の都度、意図が分かるコミットメッセージを記載。必要に応じて `release/v0.2.0` などの保存用ブランチを作成します。

## 更新方法

1. `main` 上の対象ファイルを編集してコミット（必要に応じて Pull Request でレビュー）。
2. Render の自動デプロイが成功したことを確認。
3. リリースとして保存する場合は `CHANGELOG.md` に変更点を書き、同時点のコミットから `release/vX.Y.Z` ブランチを作る。

## 公開前の確認

現在は初稿です。実績写真の利用権限、会社概要や問い合わせ先、micosa からの移行表記を正式公開前に確認してください。

## 備考

このサイトは静的な HTML / CSS / JavaScript で構成されています。ビルド処理は不要です。

## Instagramセクション

公式アカウント: https://www.instagram.com/micosa_interiordesign/

Instagram公式プロフィールの埋め込みを使用。ブラウザ側でブロックされた際もリンクから直接開けます。個々の「MY WORK」投稿は現在自動抽出できないため、写真と投稿URLが確認できたものから作品一覧へ追加してください。
