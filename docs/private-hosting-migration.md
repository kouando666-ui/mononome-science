# 家族専用学習アプリへの非公開移行手順
更新日: 2026-12-05 / 状態: 移行準備済み・切替未実施

## 目標と実施上の注意
- サイトのHTML/JS/教材画像を、家族以外には**配信しない**。
- 家族の既存Firebase認証UIDとFirestoreデータを変えず、学習履歴・電車旅をそのまま使用。
- GitHub Pagesの公開を止め、GitHubリポジトリもprivateにする。Cloudflare Accessだけ設定しても公開GitHubリポジトリのソースは見える。
- 実際のCloudflare/Firebase/GitHub管理画面の操作が完了するまで、**公開サイトは安全になっていない**。
- 公開停止は新サイトのログイン・学習履歴・アクセス拒否確認の**後**。アプリ停止やデータ消失を防ぐ。

## 移行先（Cloudflare Pages + Cloudflare Access）
1. CloudflareでWorkers & Pages → Create application → Pages → Connect to GitからこのGitHubリポジトリを選択する。
2. 「main」ブランチをproductionに指定。静的サイトなのでbuild commandは空欄、output directoryはリポジトリのルート（UIによっては「/」「.」を指定）。確認時に `/manager.html` と各JS/CSS/assetsが直接ロードできることを検証。
3. *公開可能な期間を極力作らない*: サイトの作成後、内容を共有する前にCloudflare Accessで本番ドメインを保護。テスト時はログイン済みのブラウザと未ログインのシークレットブラウザを区別する。
4. Cloudflare Pages公式手順では「Preview用 Access をオンにしただけでは、本番 `<project>.pages.dev` は保護されない」。Workers & Pages → プロジェクト → Settings → Enable access policy、AccessアプリのPublic hostnameの `*` を除去して本番を保護、続いてプレビュー向けのpolicyも再設定。管理画面の表示が変わっている場合は公式ガイドを優先。
5. AccessのAllowに家族のメールアドレスだけを**完全一致**で登録。Everyone、Bypass、公開ドメイン全体許可を入れない。OTP/PIN方式または家族のIdPを使う。家族のメールアドレス・コード・パスワードはGitHubに書かない。
6. カスタムドメインを使う場合は、*.pages.dev とは**別に**カスタムドメインにもAccessアプリを追加。Cloudflare Pagesの証明書設定が終わってからAccessをかける。
7. プレビュー・ブランチURL・デプロイ固有URLからの迂回を検査して、使わないプレビュー公開は停止。
8. 認証前にHTML/JS/assetsを返さないことを確認（スクリプト参照先を含む）。Accessの保護は画面内のJavaScriptのログイン表示とは異なる。

公式資料:
- Cloudflare Pages Git連携: https://developers.cloudflare.com/pages/configuration/git-integration/
- Cloudflare Pages本番とPreviewのAccess: https://developers.cloudflare.com/pages/platform/known-issues/#enable-access-on-your-pagesdev-domain
- Accessの公開ホスト名: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/

## Firebaseデータ移行（原則不要）
- 現在の設定は `firebase-config.js` で `kos-yotuya-pj` プロジェクトを参照し、家族ログイン後は `families/{uid}` の `catalogV2` 等にアクセスする。
- **Firebaseプロジェクトは変更しない**。UID、catalogV2、reviewV1、算数・学習履歴、電車旅を新サイトへ「コピー」する必要はない。
- Firebase Authentication → Settings → Authorized domainsに新しい `<project>.pages.dev` やカスタムドメインを追加（利用する認証方式に合わせて確認）。
- 既存のメール・パスワードで新サイトにログインし、同じ学習履歴・電車旅が表示されることを確認。
- データを操作する前に、Firebase Consoleの既存データをバックアップ。バックアップのダウンロード/管理権限がなければ作業を保留する。
- Firestore Security Rulesの**実設定**をFirebase Consoleで確認。Web配信を制限しても、不適切なFirestoreルールはデータのアクセスを許してしまう。
- `families/{uid}` が本当に既存仕様であることを確かめ、最低限 `request.auth != null && request.auth.uid == uid` に限定する方向でルールを監査。ただし他のコレクションや認証要件を理解せず**サンプルルールで全体を上書きしない**。
- Accessのメール許可とFirebase認証は**二重の独立した管理**。AccessのPINを通過してもFirebaseにサインインしたことにはならない。

## 切替前に実施する必須テスト
1. 家族メールのAccess認証 → Firebaseログイン → 理科・社会の問題が解ける。
2. 既存の過去20回の学習履歴、間違い回数、電車旅の到達駅、計算クラブの記録を比較。
3. テストの途中・完走後にFirebaseへ保存し、もう一つの端末で同期を確認。
4. 家族以外のメールを拒否。シークレットウィンドウで `/`、`/manager.html`、`/questions.js`、`/firebase-config.js`、画像を直に要求し、**サイトの実内容が返らない**ことを検証。
5. 本番URL、*.pages.devのプレビューURL、全てのカスタムドメインで同じ検査。
6. 付属 `scripts/check-private-access.mjs` でシークレット状態相当のHTTP判定を追加確認。
7. GitHub Pagesの旧URLが依然として公開中でないか確認。

## 最後の公開停止（新サイトのテストに合格してから）
1. GitHubリポジトリ Settings → Pages → Unpublish siteで旧公開サイトを停止。
2. GitHubリポジトリ Settings → General → Danger Zone → Change visibility → Private。個人/Organizationの権限とCloudflare Git連携が維持されるか確認。
3. Private化後にCloudflareが新コミットから再デプロイできることを確認する。
4. 新サイトをiPhoneのホーム画面に追加し、古いブックマークを置き換える。
5. GitHub公開履歴は過去にクローンされている可能性がある。Private化しても過去公開済みコードの流通は取り消せない。認証情報はクライアント側に埋め込まない。

## この段階での担当
- ChatGPT側：移行手順とアクセス検証スクリプトの作成、リポジトリに保管、現在の構成の検証。
- ユーザー側：CloudflareとGitHubの接続・Accessアカウント設定・メール許可、Firebaseの管理画面でのセキュリティルールの確認。秘密情報はチャットに送らない。
- 完了までやらないこと：現在のGitHub Pagesの公開停止、リポジトリPrivate化、Firebaseプロジェクト変更、既存学習履歴の削除。
