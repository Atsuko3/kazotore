# <p align="center">🏃‍♀️かぞトレ🏃‍♀️</p>

<p align="center">
  <strong>家族で運動を楽しく続けるための運動習慣化サポートアプリ。</strong><br>
  世代を超えて、お互いの健康・運動習慣を見守り合うことができます。
</p>

## 📌 概要

「かぞトレ」は、家族単位で運動データを共有し、
<p>日々の運動を無理なく・楽しく継続することを支援する Web アプリケーションです。</p>

運動の記録・可視化に加え、AIによる応援メッセージを通じて
継続のモチベーションを高める仕組みを提供します。


---

## 🎥 デモ
https://github.com/user-attachments/assets/f4882d3e-b027-4314-86e0-41bd7f5fd88a

---

## 🎯 開発背景
チームメンバーの「家族の運動不足が気になる」という実体験をきっかけに、本プロダクトの開発を開始しました。

子どもの体力低下や、大人における健康診断での指摘・体型変化など、
運動の必要性を感じながらも、日々の忙しさや心理的なハードルにより
運動を継続できないケースは多く存在します。

健康維持のためには一時的な運動ではなく、
継続的な運動習慣の定着が重要であると考え、
家族という身近なコミュニティ単位で、自然に続けられる仕組みとして
「かぞトレ」を開発しました。

---

## 🧩 主な機能
- ユーザー登録 / ログイン
- 運動データ登録・編集・削除
- 運動メニュー機能
- AIメッセージ機能

---

## 🛠️ 使用技術
### フロントエンド
<p align="left">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Next.js-111111?style=flat&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=flat&logo=tailwindcss&logoColor=white" />
</p>

### バックエンド
<p align="left">
  <img src="https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/Pydantic-E92063?style=flat&logo=pydantic&logoColor=white" />
  <img src="https://img.shields.io/badge/SQLAlchemy-D71F00?style=flat&logo=sqlalchemy&logoColor=white" />
</p>


### データベース・その他・ツールなど
<p align="left">
<img src="https://img.shields.io/badge/MySQL-4479A1?style=flat&logo=mysql&logoColor=white" />
<img src="https://img.shields.io/badge/Docker-0DB7ED?style=flat&logo=docker&logoColor=white" />
<img src="https://img.shields.io/badge/Firebase-FFCA28?style=flat&logo=firebase&logoColor=black" />
<img src="https://img.shields.io/badge/OpenAI-412991?style=flat&logo=openai&logoColor=white" />
<img src="https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white" />
<img src="https://img.shields.io/badge/GitHub_Actions-2088FF?style=flat&logo=githubactions&logoColor=white" />
<img src="https://img.shields.io/badge/Swagger-85EA2D?style=flat&logo=swagger&logoColor=black" />
</p>

---

## 🚀 工夫した点

**堅牢なセキュリティ**
- すべてのAPIに認証ロジックを実装
- フロントエンドでは認証状態に応じた Protected Routeを設計
  
**LLMの導入**
- OpenAI（gpt-4o-mini）を用いた、AI応援メッセージ機能を実装
- ユーザーの運動状況に応じたメッセージ生成を行い、継続率向上を意識した設計

---

## 🌀 苦労した点
- 認証機能の設計およびフロント・バックエンド間の連携
- 公式ドキュメントや仕様を読み込み、原因を切り分けながら解決

課題に対しては、ドキュメント調査・検証・修正を繰り返し行い、
再発防止のために実装方針を整理しました

---

## 🌱 今後の展望

**「より楽しく続けられるゲーム性の強化」**
- ポイントによる育成型コンテンツ（植物・キャラクター）
- 年齢情報をもとにした、AIによる運動メニュー提案

**「みんなで続ける、コミュニケーションの拡張」**
- 離れて暮らす家族とのデータ共有
- 通知機能の追加による継続サポート
  
---

## 👥 チーム開発・担当
- チーム人数：4名
- 役割：運動記録機能・DB設計
- 担当範囲：家族メンバーの情報GET/　運動記録機能POST・GET/　運動記録ページUI

---

## ℹ️ 補足
本リポジトリはチーム開発成果物を
ポートフォリオ用途として import したものです。

