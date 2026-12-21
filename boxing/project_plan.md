# RUSTRIOT ボクシング — 東京のボクシングジム公式サイト

## 1. プロジェクト概要
**RUSTRIOT（ラストライオット）** は、東京・渋谷と神保町の地下にあるボクシングジム。
グラフィティとストリートカルチャーの空気をまといながら、初心者からプロ志望、キッズ、女性、社会人までが通える7つのクラスを展開する。
本サイトは日本語の公式サイトとして、クラス紹介・週間スケジュール・コーチ紹介・体験申し込みまでを1箇所で完結させる。

- 拠点：渋谷スタジオ（神宮前3-14-8 B1）／神保町スタジオ（神田神保町1-32 2F）
- 営業：渋谷 6:30 - 23:00（日曜定休）／神保町 10:00 - 22:00（年中無休）
- 想定利用者：ボクシング未経験の社会人、キッズの保護者、女性、試合を目指すアマチュア

## 2. ページ構成
- `/` — トップ（ヒーロー / 実績 / クラス / 理念 / コーチ / 体験申込 / フッター）
- `/classes` — クラス一覧・絞り込み・週間スケジュール・予約フォーム・FAQ
- `/coaches` — コーチ一覧
- `/coaches/:slug` — コーチ詳細（プロフィール・資格・予約導線）

## 3. 主な機能
- [x] 日本語UI・日本語コピーライティング、和文書体（Zen Kaku Gothic New / Dela Gothic One）
- [x] ヒーローの3Dサンドバッグ（タップで揺れる）
- [x] データベース連動のクラス一覧・カテゴリ絞り込み
- [x] 週間スケジュール選択 → 予約フォーム送信 → 残枠の自動更新（class_bookings / class_sessions）
- [x] データベース連動のコーチ一覧・詳細（資格・専門・担当クラス）
- [x] 体験申し込みフォーム（Readdy Form連携、迷惑送信よけ付き）
- [x] 円建て料金表示、喫煙/持ち物/キャンセル規定の案内

## 4. データモデル（Readdy Backend）
- `classes`：slug / title / sub / body / category / level / intensity / duration / price / image / sort_order / status
- `class_sessions`：class_id / day / date_label / time_label / duration / coach / capacity / spots_left
- `class_bookings`：session_id / class_id / full_name / email / phone / experience / notes / guest_pass / status / price
- `coaches`：slug / name / handle / role / spec / bio / hometown / years / signature_class / certifications / philosophy / image

## 5. 外部連携
- Readdy Backend：クラス・日程・予約・コーチ情報の保存
- Readdy Form：体験申し込み（入会・体験レッスン申込フォーム）
- 画像：Flux生成（ボクシングジムの空気感で統一）
- Shopify / Stripe：現時点では未使用（物販やオンライン決済を始める場合に検討）

## 6. 今後のフェーズ
- 料金プラン・会員規約・プライバシーポリシーのページ追加
- 会員ログインと予約履歴の確認
- 出稽古・試合スケジュールの更新機能