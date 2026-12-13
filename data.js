// =========================================================================
// 1. DOMAIN DEFINITIONS (CLF-C02 Official 2026 Blueprint)
// =========================================================================
const DOMAINS = [
  { id: 1, code: 'D1', name: 'クラウドのコンセプト', en: 'Cloud Concepts', weight: 24, color: 'var(--chart-1)', desc: 'AWSの利点、Well-Architected 6つの柱、移行戦略(CAF/7R)、クラウド経済学' },
  { id: 2, code: 'D2', name: 'セキュリティとコンプライアンス', en: 'Security & Compliance', weight: 30, color: 'var(--chart-2)', desc: '責任共有モデル、IAM、暗号化、脅威検知・防御・監査サービス' },
  { id: 3, code: 'D3', name: 'クラウドテクノロジーとサービス', en: 'Technology & Services', weight: 34, color: 'var(--chart-3)', desc: 'グローバルインフラ、計算・ストレージ・DB・ネットワーク・運用・AI/ML' },
  { id: 4, code: 'D4', name: '請求、料金、およびサポート', en: 'Billing, Pricing & Support', weight: 12, color: 'var(--chart-4)', desc: '料金モデル、EC2購入オプション、コスト管理ツール、2026年最新サポートプラン' }
];

// =========================================================================
// 2. CURRICULUM LESSONS (12 Step-by-Step Beginner Lessons)
// =========================================================================
const LESSONS = [
  {
    id: 'L1', domain: 1, step: 'Lesson 01', duration: '8分',
    title: 'そもそもクラウド・AWSとは？（6つのメリット）',
    subtitle: 'IT未経験でもわかる「サーバーを借りる」仕組みと試験必出の6大メリット',
    analogy: '従来の「オンプレミス（自社サーバー）」は、家で電気を使うために「自分の庭に発電所を建てる」ようなもの。高額な初期費用がかかり、壊れたら自分で直す必要があります。一方、AWS（クラウド）は「電力会社から使った分だけ電気を買う」仕組みです。スイッチ一つですぐ使え、使わなければ料金はかかりません。',
    sections: [
      {
        heading: 'AWSクラウドの6つのメリット（試験超頻出！）',
        type: 'table',
        headers: ['メリット', 'わかりやすい意味', '試験で出る言い換えキーワード'],
        rows: [
          ['固定費を変動費に', 'サーバー購入（初期投資：CapEx）をやめ、使った分だけ払う（運用費：OpEx）', '設備投資→変動費、従量課金（Pay-as-you-go）'],
          ['規模の経済のメリット', '世界中の何百万社がAWSを使うため、AWSが大量仕入れで安く提供できる', '利用量増加に伴う値下げ、オンプレミスより低価格'],
          ['キャパシティ予測の不要', '「アクセス急増に備えて余分に買う」無駄がなくなり、需要に合わせて伸縮できる', '過剰プロビジョニング解消、弾力性（Elasticity）'],
          ['スピードと俊敏性の向上', '数週間かかったサーバー調達が数分で完了し、実験や開発が爆速になる', '俊敏性（Agility）、イノベーション、失敗コスト低減'],
          ['データセンター運用からの解放', '物理サーバーの設置・配線・冷却の重労働（差別化につながらない作業）をAWSに任せる', 'ビジネスに集中、Undifferentiated heavy lifting'],
          ['数分で世界中に展開', '数クリックで東京・米国・欧州など世界中のリージョンにシステムを配信できる', '低レイテンシー（低遅延）、グローバル展開']
        ]
      },
      {
        heading: '3つのクラウドモデル（IaaS / PaaS / SaaS）',
        type: 'bullets',
        items: [
          '<strong>IaaS（インフラを借りる）</strong>：仮想サーバーやネットワークなど土台だけ借りる。OS管理は自分。例：Amazon EC2',
          '<strong>PaaS（実行環境を借りる）</strong>：OSやミドルウェアはAWSにお任せし、アプリだけ載せる。例：AWS Elastic Beanstalk',
          '<strong>SaaS（完成済みソフトを使う）</strong>：すぐ使えるアプリを利用する。例：Gmail、Microsoft 365、Amazon WorkMail'
        ]
      },
      {
        heading: '3つのデプロイモデル',
        type: 'bullets',
        items: [
          '<strong>クラウド（オールインクラウド）</strong>：すべてをAWS上で構築・移行して運用。',
          '<strong>ハイブリッドクラウド</strong>：オンプレミス（自社環境）とAWSを接続して併用（法規制や段階的移行でよく使う）。',
          '<strong>オンプレミス（プライベートクラウド）</strong>：自社データセンター内だけで運用。'
        ]
      }
    ],
    tip: '「予測不要で自動伸縮する＝弾力性（Elasticity）」「素早く試してビジネス価値を出す＝俊敏性（Agility）」「初期費用(CapEx)→変動費(OpEx)」の3フレーズは本番で何度も問われます！',
    miniQuiz: [
      {
        q: '自社の物理サーバー購入費（固定費）をなくし、使った分だけ支払う形態に切り替えられるAWSの利点は？',
        options: ['規模の経済のメリット', '固定費を変動費に替える', 'キャパシティの予測を不要にする', '数分で世界中にデプロイする'],
        answer: 1,
        explain: '設備投資（CapEx・固定費）を従量課金の運用費（OpEx・変動費）に変えられるのが「固定費を変動費に替える」利点です。'
      },
      {
        q: '繁忙期だけサーバーを増やし、閑散期に減らすことで無駄なコストを防ぐクラウドの特性は？',
        options: ['弾力性（Elasticity）', '耐久性（Durability）', '規模の経済', '疎結合'],
        answer: 0,
        explain: '需要の変化に応じてリソースを柔軟に拡大・縮小できる性質を「弾力性（Elasticity）」と呼びます。'
      }
    ]
  },
  {
    id: 'L2', domain: 1, step: 'Lesson 02', duration: '9分',
    title: 'Well-Architected 6つの柱と移行戦略（CAF・7R）',
    subtitle: '良いクラウド設計の教科書と、オンプレミスからAWSへ引っ越す時の考え方',
    analogy: '家を建てるとき「耐震性・省エネ・防犯・メンテのしやすさ」などチェック基準がありますよね？AWSが作った「良いシステム設計の6つの基準」が Well-Architected Framework です。また、会社全体で引っ越す段取り表が AWS CAF、荷物の運び方の7パターンが 7R です。',
    sections: [
      {
        heading: 'AWS Well-Architected Framework の6つの柱（全部暗記！）',
        type: 'table',
        headers: ['柱（Pillar）', 'ひとことで言うと', '試験で出るキーワード'],
        rows: [
          ['1. 運用上の優秀性', '日々の運用を自動化し、継続的に改善する', 'コードとしての運用（IaC）、小さな変更を頻繁に、手順書、障害から学ぶ'],
          ['2. セキュリティ', 'データとシステムを保護し、最小権限を守る', '暗号化、最小権限、トレーサビリティ、全層での防御'],
          ['3. 信頼性', '障害が起きても自動で復旧し、動き続ける', '自動復旧、障害テスト、水平スケール、複数AZ冗長化'],
          ['4. パフォーマンス効率', '最適なリソースを選び、変化に合わせて効率よく動かす', 'サーバーレス活用、最新技術・最適インスタンス選択、グローバル展開'],
          ['5. コスト最適化', '無駄な支出を省き、最小コストで価値を出す', '使った分だけ払う、不要リソース停止、マネージドサービス活用'],
          ['6. 持続可能性', '環境負荷・二酸化炭素排出量を最小化する', '省エネ、ハードウェア利用率最大化、マネージドサービス、リージョン選定']
        ]
      },
      {
        heading: 'AWS CAF（クラウド導入フレームワーク）の6つのパースペクティブ',
        type: 'bullets',
        items: [
          '<strong>ビジネス系（3つ）</strong>：<strong>ビジネス</strong>（ITと経営の整合）、<strong>ピープル</strong>（人材育成・組織変革）、<strong>ガバナンス</strong>（リスク管理・統制）',
          '<strong>テクノロジー系（3つ）</strong>：<strong>プラットフォーム</strong>（クラウド基盤設計）、<strong>セキュリティ</strong>（データ・アクセス保護）、<strong>オペレーション</strong>（日々の運用・監視）'
        ]
      },
      {
        heading: 'クラウド移行の 7R 戦略（よく出る5つを確実に！）',
        type: 'table',
        headers: ['戦略名', '別名・内容', 'いつ使う？'],
        rows: [
          ['Rehost（リホスト）', 'リフト＆シフト', 'アプリを変更せずそのままAWSへ移す（最速・簡単）'],
          ['Replatform（リプラットフォーム）', 'リフト＆リシェイプ', 'OSやDBだけマネージド（RDS等）に変える小規模改善'],
          ['Refactor / Re-architect', 'リファクタリング', 'サーバーレスやマイクロサービスに本格的に作り変える'],
          ['Repurchase（リパーチェス）', 'ドロップ＆ショップ', '既存ソフトをやめてSaaS製品などに買い替える'],
          ['Relocate / Retain / Retire', '再配置 / 保持 / 廃止', 'VMwareごと移す(Relocate) / 今は残す(Retain) / 使わないので捨てる(Retire)']
        ]
      }
    ],
    tip: '「小さく頻繁で可逆的な変更を行う」は運用上の優秀性、「環境負荷やCO2削減」は持続可能性、「そのまま移す＝Rehost」「少し変える＝Replatform」「SaaSへ買い替え＝Repurchase」と一対一で覚えましょう！',
    miniQuiz: [
      {
        q: '「環境への影響を最小限に抑え、エネルギー効率を高める」ことに対応する Well-Architected Framework の柱は？',
        options: ['コスト最適化', '運用上の優秀性', '持続可能性（Sustainability）', 'パフォーマンス効率'],
        answer: 2,
        explain: '2021年末に追加された第6の柱「持続可能性（Sustainability）」は、クラウドワークロードの環境負荷・エネルギー消費を最小化することがテーマです。'
      },
      {
        q: '既存アプリケーションのコードは変更せず、データベースだけオンプレミスからAmazon RDSへ切り替える移行戦略は？',
        options: ['Rehost（リホスト）', 'Replatform（リプラットフォーム）', 'Repurchase（リパーチェス）', 'Retire（リタイア）'],
        answer: 1,
        explain: 'コアのアーキテクチャを変えずに、DBをマネージドサービス(RDS)へ置き換える等の小さな最適化を行うのが Replatform です。'
      }
    ]
  },
  {
    id: 'L3', domain: 2, step: 'Lesson 03', duration: '8分',
    title: '超頻出！AWS責任共有モデル',
    subtitle: '「AWSが守る範囲」と「自分が守る範囲」の境界線をインタラクティブに完全理解',
    analogy: '賃貸マンションを想像してください。大家さん（AWS）は「建物自体の耐震・エントランスの警備・共用廊下の電気」を守ります。一方、入居者（ユーザー）は「部屋の鍵を閉めること・室内の貴重品管理・誰を部屋に入れるか」を守ります。これが責任共有モデルです！',
    interactive: 'shared-responsibility',
    sections: [
      {
        heading: '合言葉は「OF（の）」と「IN（内）」',
        type: 'bullets',
        items: [
          '<strong>AWSの責任＝クラウド「の」セキュリティ（Security OF the Cloud）</strong>：物理データセンターの警備、物理サーバー・ハードウェア、仮想化レイヤー（ハイパーバイザー）、リージョン・AZ・エッジロケーションのインフラ運用。',
          '<strong>ユーザーの責任＝クラウド「内」のセキュリティ（Security IN the Cloud）</strong>：顧客データ、暗号化設定、IAMアクセス権限、ネットワーク設定（セキュリティグループ/NACL）、EC2のゲストOSパッチ適用・ファイアウォール設定。',
          '<strong>両者の共有管理（Shared Controls）</strong>：パッチ管理（基盤はAWS、ゲストOSは顧客）、構成管理、従業員のセキュリティ教育・意識向上。'
        ]
      },
      {
        heading: 'サービスによる責任範囲の変化（ひっかけ注意！）',
        type: 'bullets',
        items: [
          '<strong>Amazon EC2（IaaS）</strong>：ゲストOSのセキュリティパッチ適用は<strong>顧客の責任</strong>。',
          '<strong>Amazon RDS（マネージドDB）</strong>：OSやDBエンジンのパッチ適用は<strong>AWSの責任</strong>。ただしデータの暗号化・アクセス権設定・DB内データ管理は<strong>顧客の責任</strong>。',
          '<strong>Amazon S3 / DynamoDB / Lambda（抽象化サービス）</strong>：インフラ・OS・プラットフォームすべてAWS管理。顧客は「データ・アクセス制御（バケットポリシー等）・暗号化設定」に集中。'
        ]
      }
    ],
    tip: '「物理・ハードウェア・ハイパーバイザー・データセンター」と来たら100% AWSの責任。「データ・IAM・暗号化・EC2のゲストOSパッチ・セキュリティグループ」と来たら顧客の責任です！',
    miniQuiz: [
      {
        q: 'AWS責任共有モデルにおいて、Amazon EC2インスタンスのゲストOSへのセキュリティパッチ適用は誰の責任ですか？',
        options: ['AWSの責任', '顧客（ユーザー）の責任', 'AWSと顧客の共同責任', 'AWS Marketplaceパートナーの責任'],
        answer: 1,
        explain: 'EC2はIaaSであり、ハイパーバイザーまではAWSが管理しますが、ゲストOSのパッチ適用やOS内ファイアウォール設定は顧客の責任です。'
      },
      {
        q: '次のうち、AWSの責任（クラウド「の」セキュリティ）に該当するものはどれですか？',
        options: ['S3バケットのアクセス権限設定', 'IAMユーザーのMFA有効化', 'データセンターの物理的な入退室管理と故障ディスクの廃棄', 'EC2インスタンスに保存する顧客データの暗号化'],
        answer: 2,
        explain: 'データセンターの物理セキュリティ、環境制御、ハードウェアの廃棄などはすべてAWSの責任です。'
      }
    ]
  },
  {
    id: 'L4', domain: 2, step: 'Lesson 04', duration: '8分',
    title: 'IAMとアクセス管理（ゼロからわかる権限設計）',
    subtitle: 'ルートユーザー保護・IAMユーザー/グループ/ロール・最小権限の原則',
    analogy: '会社のセキュリティカードを想像してください。社長のマスターキー（ルートユーザー）は普段金庫にしまい、社員一人ひとりに社員証（IAMユーザー）を配ります。部署ごとの権限（IAMグループ）を付け、来客や業者には一時的なビジターパス（IAMロール）を貸し出します。',
    sections: [
      {
        heading: 'IAMの4大要素（役割の違いを明確に）',
        type: 'table',
        headers: ['要素', '役割', 'ポイント・ベストプラクティス'],
        rows: [
          ['ルートユーザー', 'AWSアカウント作成時の全権限アカウント', '普段使い厳禁！アクセスキーは作らず、必ずMFAを設定して厳重保管'],
          ['IAMユーザー', '人・アプリに割り当てる個別ID', '初期状態は権限ゼロ。1人1アカウント作成し使い回さない'],
          ['IAMグループ', 'IAMユーザーをまとめる箱（例：開発部）', '権限（ポリシー）は個別ユーザーではなくグループに付けるのが推奨'],
          ['IAMロール', '一時的な認証情報を発行する仕組み', 'EC2やLambdaに権限を渡すときや、他アカウントからのアクセスに使用（パスワード不要）'],
          ['IAMポリシー', '「何を許可/拒否するか」を書いたJSON文書', '最小権限の原則（必要な権限だけを与える）。明示的拒否が最優先']
        ]
      },
      {
        heading: '複数アカウント＆シングルサインオン管理',
        type: 'bullets',
        items: [
          '<strong>AWS IAM Identity Center（旧 AWS SSO）</strong>：複数AWSアカウントや外部アプリに1回のログインでアクセスできる統合ログイン基盤。',
          '<strong>AWS Organizations + SCP（サービスコントロールポリシー）</strong>：会社内の複数AWSアカウントを階層管理し、「全アカウントで特定リージョンを禁止」などの最大権限ガードレールを敷く。',
          '<strong>AWS Security Token Service (STS)</strong>：IAMロールで使われる「一時的な認証情報」を発行する裏方サービス。'
        ]
      }
    ],
    tip: '「EC2インスタンスからS3へ安全にアクセスしたい（アクセスキーをコードに書きたくない）」と出たら、答えは即答で「IAMロール」です！',
    miniQuiz: [
      {
        q: 'Amazon EC2上で動くアプリケーションからAmazon S3へ安全にアクセスさせるためのベストプラクティスは？',
        options: ['ルートユーザーのアクセスキーをコードに埋め込む', 'IAMユーザーのアクセスキーをEC2内に保存する', 'S3アクセス権限を持つIAMロールをEC2にアタッチする', 'S3バケットをパブリック公開する'],
        answer: 2,
        explain: 'EC2にIAMロールを割り当てることで、長期的なアクセスキーを保存せず一時的な認証情報で安全にS3へアクセスできます。'
      },
      {
        q: 'AWSアカウント作成直後にルートユーザーに対して実施すべき最優先のセキュリティ対策は？',
        options: ['ルートユーザーのアクセスキーを2つ作成する', 'ルートユーザーにMFA（多要素認証）を有効化し、日常業務では使わない', 'ルートユーザーをIAMグループに追加する', 'ルートユーザーのパスワードをチーム全員に共有する'],
        answer: 1,
        explain: 'ルートユーザーはアカウントの全権限を持つため、MFAを必ず有効化し、アクセスキーは作成せず、日常操作は管理者権限のIAMユーザー等で行います。'
      }
    ]
  },
  {
    id: 'L5', domain: 2, step: 'Lesson 05', duration: '9分',
    title: 'AWSセキュリティ＆監査サービス総まとめ',
    subtitle: '試験で最も混同しやすいセキュリティ系サービスを「役割キーワード」で一網打尽',
    analogy: 'オフィスビルの防犯に例えると、建物の門番が「WAF / Shield」、館内の不審な動きをAI監視するのが「GuardDuty」、ドアの鍵のかけ忘れや脆弱性を点検するのが「Inspector」、機密書類（個人情報）を探し出すのが「Macie」、防犯カメラの全操作履歴が「CloudTrail」です。',
    sections: [
      {
        heading: '超頻出セキュリティサービス一覧（試験の鉄板キーワード）',
        type: 'table',
        headers: ['サービス名', 'ひと言でいうと', '問題文に出る決定打キーワード'],
        rows: [
          ['AWS Shield', 'DDoS攻撃からの防御', 'DDoS保護。Standard（全顧客無料・自動）、Advanced（有料・24/7 SRTサポート・コスト保護）'],
          ['AWS WAF', 'Webアプリ向けファイアウォール', 'SQLインジェクション、XSS（クロスサイトスクリプティング）、IP制限、CloudFront/ALBに適用'],
          ['Amazon GuardDuty', 'AIによる脅威検知', '不正アクセス・仮想通貨マイニング・異常なAPI通信を機械学習で継続監視'],
          ['Amazon Inspector', '脆弱性・パッチ漏れの自動診断', 'EC2・コンテナイメージ(ECR)・Lambdaのソフトウェア脆弱性(CVE)をスキャン'],
          ['Amazon Macie', 'S3内の個人情報(PII)検出', '機械学習でS3バケット内のクレジットカード番号や個人情報を自動発見・保護'],
          ['AWS Security Hub', 'セキュリティ警告の統合ダッシュボード', 'GuardDuty/Inspector/Macieなどの結果を一元集約し、CIS等の準拠チェック'],
          ['AWS KMS', '暗号化キーの作成・管理', '保管データの暗号化キー管理（マネージド）。ハードウェア専用機が必要なら CloudHSM'],
          ['AWS Secrets Manager', 'DBパスワード等の秘密情報管理', 'パスワードやAPIキーの安全な保管と「自動ローテーション」'],
          ['AWS Artifact', 'コンプライアンス証明書の取得窓口', 'SOC・ISO・PCI DSS等の監査レポートやBAA契約書をダウンロード'],
          ['AWS CloudTrail', 'API操作履歴（監査ログ）の記録', '「誰が・いつ・どのリソースを変更/削除したか」の証跡・ガバナンス'],
          ['AWS Config', '設定変更履歴とルール準拠チェック', 'リソース構成のタイムライン記録、「暗号化されていないS3」等の設定違反検知']
        ]
      },
      {
        heading: '暗号化の基本：転送中 vs 保管時',
        type: 'bullets',
        items: [
          '<strong>転送中の暗号化（Encryption in Transit）</strong>：TLS/SSL（HTTPS）で通信経路を保護。SSL/TLS証明書の無料発行・自動更新は <strong>AWS Certificate Manager (ACM)</strong>。',
          '<strong>保管時の暗号化（Encryption at Rest）</strong>：S3・EBS・RDS等に保存するデータを <strong>AWS KMS</strong> のキー等で暗号化。'
        ]
      }
    ],
    tip: '「DDoS＝Shield」「SQLインジェクション/XSS＝WAF」「個人情報(PII)＝Macie」「脆弱性診断＝Inspector」「異常検知＝GuardDuty」「監査レポートDL＝Artifact」「誰が操作したか＝CloudTrail」の7セットは必ず満点を取りましょう！',
    miniQuiz: [
      {
        q: 'Amazon S3バケットに誤って保存された顧客のクレジットカード番号や個人情報（PII）を自動的に検出するサービスは？',
        options: ['Amazon GuardDuty', 'Amazon Inspector', 'Amazon Macie', 'AWS Artifact'],
        answer: 2,
        explain: 'Amazon Macieは機械学習を用いてS3内の機密データ・個人情報（PII）を自動検出・保護するサービスです。'
      },
      {
        q: '自社がAWSのコンプライアンス準拠（ISO 27001やSOC 2レポート等）を監査法人へ提出するためにレポートをダウンロードできるサービスは？',
        options: ['AWS Trusted Advisor', 'AWS Artifact', 'AWS Config', 'AWS Security Hub'],
        answer: 1,
        explain: 'AWS ArtifactはAWSのセキュリティ・コンプライアンスレポートやオンライン契約書にオンデマンドでアクセスできる無料ポータルです。'
      }
    ]
  },
  {
    id: 'L6', domain: 3, step: 'Lesson 06', duration: '9分',
    title: 'グローバルインフラとネットワーク基礎',
    subtitle: 'リージョン・AZ・エッジロケーションの階層構造とVPC・Route 53・CloudFront',
    analogy: 'AWSの世界規模の設備は「国/地域（リージョン）＞ 複数の離れたビル（AZ）＞ 街角のコンビニ（エッジロケーション）」の3階層です。コンビニ（エッジ）に人気商品を置いておけば、遠くの倉庫まで行かずにお客さんへすぐ届けられます（CloudFront）。',
    interactive: 'global-infra',
    sections: [
      {
        heading: 'グローバルインフラの主要単位',
        type: 'table',
        headers: ['用語', '内容', '試験でのポイント'],
        rows: [
          ['リージョン (Region)', '東京・大阪・バージニア等の独立した地理的エリア', '選定基準4つ：①法規制/データ主権 ②ユーザーとの近さ(遅延) ③対応サービス ④料金'],
          ['アベイラビリティーゾーン (AZ)', '1リージョン内にある1つ以上の独立データセンター群', '電源・冷却・物理距離が分離され高速光ファイバー接続。複数AZ配置で「高可用性」を実現'],
          ['エッジロケーション', '世界中に数百か所あるキャッシュ拠点', 'Amazon CloudFront（コンテンツ高速配信）や Route 53 で使用し低レイテンシー化'],
          ['AWS Local Zones', '大都市圏の近くに計算リソースを配置', '1桁ミリ秒の超低遅延が必要なゲーム・映像処理向け'],
          ['AWS Outposts', 'AWSの物理ラックを自社データセンターに設置', 'オンプレミス環境でAWSサービスをそのまま動かしたいハイブリッド向け']
        ]
      },
      {
        heading: 'ネットワーク主要サービス',
        type: 'bullets',
        items: [
          '<strong>Amazon VPC</strong>：AWS上に作る自分専用の仮想ネットワーク。パブリックサブネット（ネット接続可）とプライベートサブネット（DB等、外部非公開）に分ける。',
          '<strong>セキュリティグループ vs ネットワークACL（超頻出！）</strong>：セキュリティグループは<strong>インスタンス単位・ステートフル・許可ルールのみ</strong>。NACLは<strong>サブネット単位・ステートレス・許可と拒否の両方</strong>。',
          '<strong>Amazon Route 53</strong>：高可用性DNSサービス（ドメイン名 ⇔ IPアドレス変換、ヘルスチェック）。',
          '<strong>Amazon CloudFront</strong>：世界中のエッジロケーションに画像・動画等をキャッシュして高速配信するCDN。',
          '<strong>AWS Direct Connect vs Site-to-Site VPN</strong>：Direct Connectは<strong>物理専用線</strong>（高速・安定・高額・開通に時間）。VPNは<strong>インターネット経由の暗号化トンネル</strong>（安価・すぐ開通）。'
        ]
      }
    ],
    tip: '「高可用性（High Availability）」「耐障害性（Fault Tolerance）」を実現する基本は「1つのリージョン内の複数AZ（マルチAZ）に分散配置すること」です！',
    miniQuiz: [
      {
        q: '世界中のユーザーにWebサイトの静的コンテンツ（画像や動画）を低遅延で配信するためにエッジロケーションを活用するサービスは？',
        options: ['AWS Direct Connect', 'Amazon CloudFront', 'Amazon VPC', 'AWS Global Accelerator'],
        answer: 1,
        explain: 'Amazon CloudFrontは世界中のエッジロケーションにコンテンツをキャッシュして高速配信するCDNサービスです。'
      },
      {
        q: 'Amazon VPCにおいて、サブネット単位で適用され、許可ルールと明示的な拒否ルールの両方を設定できるステートレスなファイアウォールは？',
        options: ['セキュリティグループ', 'ネットワークACL（NACL）', 'AWS WAF', 'インターネットゲートウェイ'],
        answer: 1,
        explain: 'サブネット単位・ステートレス・許可/拒否の両方＝ネットワークACL（NACL）。インスタンス単位・ステートフル・許可のみ＝セキュリティグループです。'
      }
    ]
  },
  {
    id: 'L7', domain: 3, step: 'Lesson 07', duration: '8分',
    title: 'コンピューティングサービス（EC2・Lambda・コンテナ）',
    subtitle: 'アプリを動かす「計算エンジン」の選び方とスケーリングの仕組み',
    analogy: 'レストランのキッチンに例えると、好きな機材を全部揃えて自分で調理するのが「EC2」、食材だけ渡せば料理が完成して使った秒数だけ払うのが「Lambda（サーバーレス）」、持ち運びできる規格化されたお弁当箱が「コンテナ（ECS/EKS）」です。',
    sections: [
      {
        heading: '主要コンピューティングサービスの使い分け',
        type: 'table',
        headers: ['サービス', '特徴', 'どんな時に選ぶ？'],
        rows: [
          ['Amazon EC2', 'AWSの基本となる仮想サーバー（IaaS）', 'OSやソフトを自由に設定して動かしたいとき。インスタンスファミリー（汎用/計算/メモリ最適化等）を選択'],
          ['AWS Lambda', 'サーバーレス実行環境（最大15分）', 'サーバー管理不要！イベント駆動（S3アップロード時など）でコードを実行し、実行時間ミリ秒単位で課金'],
          ['Amazon ECS / EKS', 'Dockerコンテナのオーケストレーション', 'コンテナを大量管理。ECSはAWS独自で簡単、EKSはオープンソースのKubernetes互換'],
          ['AWS Fargate', 'コンテナ用のサーバーレス実行基盤', 'ECSやEKSで「裏側のEC2サーバー管理」をなくしたいときに組み合わせる'],
          ['AWS Elastic Beanstalk', 'PaaS型のWebアプリ自動構築', 'コードをアップロードするだけでEC2・ALB・Auto Scaling等を自動構築・管理（利用料無料、リソース代のみ）'],
          ['Amazon Lightsail', '月額定額の超かんたんVPS', '個人サイトや小規模WordPress等を固定料金ですぐ始めたい初心者向け']
        ]
      },
      {
        heading: 'アクセス集中に耐える2大コンビ',
        type: 'bullets',
        items: [
          '<strong>Elastic Load Balancing (ELB)</strong>：届いたアクセスを複数のEC2インスタンスに自動で均等に振り分ける交通整理係（HTTP/HTTPS向けはALB、超高速TCP向けはNLB）。',
          '<strong>Amazon EC2 Auto Scaling</strong>：CPU使用率やアクセス数に応じてEC2の台数を自動で増減させる（スケールアウト/イン）。故障したインスタンスの自動入れ替えも行う！'
        ]
      }
    ],
    tip: '「サーバー管理を完全にゼロにしたい＋イベント駆動＋短時間処理」＝Lambda、「コンテナでサーバー管理ゼロ」＝Fargate、「コードだけ渡してWeb環境自動作成」＝Elastic Beanstalk！',
    miniQuiz: [
      {
        q: 'サーバーのプロビジョニングや管理を一切行わず、S3へのファイルアップロードをきっかけに画像リサイズ処理を実行し、実行時間分だけ課金されるサービスは？',
        options: ['Amazon EC2', 'AWS Lambda', 'Amazon Lightsail', 'AWS Batch'],
        answer: 1,
        explain: 'イベント駆動・サーバーレス・実行時間のみの従量課金といえばAWS Lambdaです。'
      },
      {
        q: 'Amazon ECS上でコンテナを実行する際、基盤となるEC2インスタンスの管理を不要にするサーバーレスコンピューティングエンジンは？',
        options: ['AWS Fargate', 'AWS Outposts', 'Amazon EKS', 'AWS Elastic Beanstalk'],
        answer: 0,
        explain: 'AWS FargateはECS/EKSと組み合わせて使うサーバーレスなコンテナ実行基盤です。'
      }
    ]
  },
  {
    id: 'L8', domain: 3, step: 'Lesson 08', duration: '9分',
    title: 'ストレージサービス（S3・EBS・EFS・Snow Family）',
    subtitle: 'データの「置き場所」3種類の違いと、S3の激安アーカイブ戦略',
    analogy: 'パソコンに内蔵する外付けSSDが「EBS（1台専用）」、会社の全員で同時に開ける共有フォルダが「EFS」、世界中のどこからでもURLでアクセスできる超巨大クラウド倉庫が「S3」です。',
    sections: [
      {
        heading: '3大ストレージの違い（試験鉄板！）',
        type: 'table',
        headers: ['サービス', 'ストレージの種類', '特徴・用途'],
        rows: [
          ['Amazon S3', 'オブジェクトストレージ', '耐久性イレブンナイン（99.999999999%）！画像・動画・バックアップ・静的Webサイト配信に最適。容量無制限'],
          ['Amazon EBS', 'ブロックストレージ', 'EC2に1対1でつなぐ仮想ハードディスク（同一AZ内）。OSインストールや高速DBデータ向け。スナップショットでS3にバックアップ可'],
          ['Amazon EFS', 'ファイルストレージ（NFS）', '複数のLinux EC2インスタンスから「同時に」マウントして共有できるフルマネージド共有フォルダ（複数AZ対応）']
        ]
      },
      {
        heading: 'Amazon S3 の主要ストレージクラス（コスト最適化の要）',
        type: 'table',
        headers: ['クラス名', '特徴・向いているデータ'],
        rows: [
          ['S3 Standard', '頻繁にアクセスするデータ向け（デフォルト・複数AZ自動複製）'],
          ['S3 Intelligent-Tiering', 'アクセスパターンが不明・変化するデータを自動で最適クラスへ移動しコスト削減！'],
          ['S3 Standard-IA / One Zone-IA', 'アクセス頻度は低いが、必要な時はすぐ取り出したいデータ（One Zone-IAは1AZのみなのでさらに安い・再作成可能データ向け）'],
          ['S3 Glacier Instant / Flexible', '長期アーカイブ用（Instantはミリ秒取得、Flexibleは数分〜数時間）'],
          ['S3 Glacier Deep Archive', '最も低コスト！年1〜2回しか見ない法定保存データ等（取り出しに12時間）']
        ]
      },
      {
        heading: 'ハイブリッド＆大容量データ移行ストレージ',
        type: 'bullets',
        items: [
          '<strong>AWS Storage Gateway</strong>：オンプレミス環境からAWSクラウドストレージ（S3等）へシームレスに接続するハイブリッドブリッジ。',
          '<strong>AWS Snow Family（Snowball Edge等）</strong>：数十TB〜PB級の超大容量データをネットワークではなく「物理専用ハードウェアの郵送」でAWSへ移行（エッジ処理も可能）。',
          '<strong>Amazon FSx</strong>：Windowsファイルサーバー（FSx for Windows File Server）や高性能計算（FSx for Lustre）向け。'
        ]
      }
    ],
    tip: '「アクセスパターンが予測できないデータ」→ S3 Intelligent-Tiering、「最安値で長期アーカイブ」→ S3 Glacier Deep Archive、「複数EC2から同時共有（Linux）」→ EFS！',
    miniQuiz: [
      {
        q: 'アクセスパターンが予測しづらく頻繁に変化する大量のオブジェクトに対し、自動的にストレージコストを最適化できるS3ストレージクラスは？',
        options: ['S3 Standard-IA', 'S3 Intelligent-Tiering', 'S3 Glacier Deep Archive', 'S3 One Zone-IA'],
        answer: 1,
        explain: 'S3 Intelligent-Tieringはアクセス頻度を監視し、最適な料金階層へ自動移動してくれるクラスです。'
      },
      {
        q: '複数のAZにまたがる複数のLinux EC2インスタンスから、同時に同じファイルを読み書き共有したい場合に最適なサービスは？',
        options: ['Amazon EBS', 'Amazon EFS', 'Amazon S3 Glacier', 'AWS Snowball'],
        answer: 1,
        explain: '複数EC2（Linux）から同時にマウントできる共有ファイルストレージはAmazon EFSです。'
      }
    ]
  },
  {
    id: 'L9', domain: 3, step: 'Lesson 09', duration: '9分',
    title: 'データベース・分析・AI/MLサービス',
    subtitle: 'SQLとNoSQLの使い分け、データ分析、そして生成AIサービスまで整理',
    analogy: '表計算のようにきっちり行と列で管理するのが「RDS/Aurora（リレーショナルDB）」、自由な形式で超高速に大量処理するのが「DynamoDB（NoSQL）」、よく聞く質問の答えを付箋に貼って手元に置くのが「ElastiCache（メモリキャッシュ）」です。',
    sections: [
      {
        heading: 'AWSデータベースの選び方',
        type: 'table',
        headers: ['サービス', '種類', '特徴・試験キーワード'],
        rows: [
          ['Amazon RDS', 'リレーショナルDB (SQL)', 'MySQL, PostgreSQL, Oracle, SQL Server等をマネージド運用。マルチAZで高可用性、リードレプリカで読取高速化'],
          ['Amazon Aurora', 'AWS独自リレーショナルDB', 'MySQL/PostgreSQL互換でRDSより最大5倍高速、3AZに6コピー自動複製で超堅牢'],
          ['Amazon DynamoDB', 'NoSQL（キーバリュー）', 'サーバーレス・1桁ミリ秒の超低遅延・自動スケール。ゲームスコアやショッピングカートに最適'],
          ['Amazon ElastiCache', 'インメモリキャッシュ', 'Redis(Valkey)やMemcachedをメモリ上で動かし、DBへの負荷を減らして超高速応答'],
          ['Amazon Redshift', 'データウェアハウス (OLAP)', 'ペタバイト級の履歴データをSQLで高速集計・BI分析する専用データベース'],
          ['Amazon DocumentDB / Neptune', 'ドキュメント / グラフDB', 'DocumentDBはMongoDB互換JSON向け、NeptuneはSNSの人間関係などのグラフDB'],
          ['AWS DMS', 'データベース移行', 'オンプレDBからAWSへ「ほぼダウンタイムなし」でデータ移行（異種DB変換はSCTと併用）']
        ]
      },
      {
        heading: 'データ分析 ＆ AI / 生成AI（CLF-C02注目分野！）',
        type: 'bullets',
        items: [
          '<strong>Amazon Athena</strong>：S3に置いたファイルをサーバーレスで直接SQL分析！',
          '<strong>Amazon QuickSight</strong>：ビジネス向けのサーバーレスBIダッシュボード可視化ツール。',
          '<strong>Amazon Bedrock</strong>：ClaudeやTitan等の基盤モデル（生成AI）をAPI経由で簡単に使えるフルマネージドサービス。',
          '<strong>Amazon SageMaker</strong>：データサイエンティストが機械学習モデルを構築・学習・デプロイするための統合プラットフォーム。',
          '<strong>特化型AIサービス（一問一答でよく出る！）</strong>：画像/動画認識＝<strong>Rekognition</strong>、文章の感情/キーワード分析＝<strong>Comprehend</strong>、音声→文字起こし＝<strong>Transcribe</strong>、文字→音声読み上げ＝<strong>Polly</strong>、翻訳＝<strong>Translate</strong>、文書OCR抽出＝<strong>Textract</strong>、チャットボット＝<strong>Lex</strong>、検索＝<strong>Kendra</strong>。'
        ]
      }
    ],
    tip: '特化型AIサービスは名前から連想すると楽勝！「Transcribe＝書き起こし」「Polly＝オウム（しゃべる）」「Rekognition＝Recognize（認識）」「Comprehend＝理解（文章分析）」「Textract＝Text+Extract（文字抽出）」！',
    miniQuiz: [
      {
        q: 'どんな規模でも1桁ミリ秒の安定したレスポンスを提供する、フルマネージドかつサーバーレスなNoSQL（キーバリュー型）データベースは？',
        options: ['Amazon RDS', 'Amazon DynamoDB', 'Amazon Redshift', 'Amazon Aurora'],
        answer: 1,
        explain: 'キーバリュー型NoSQL・サーバーレス・1桁ミリ秒の超低遅延はAmazon DynamoDBの特徴です。'
      },
      {
        q: 'スキャンした請求書やPDF書類から、テキストや表のデータを自動で抽出するAIサービスは？',
        options: ['Amazon Comprehend', 'Amazon Textract', 'Amazon Transcribe', 'Amazon Polly'],
        answer: 1,
        explain: 'Amazon Textractはドキュメントからテキスト・フォーム・表を自動抽出するOCR系AIサービスです。'
      }
    ]
  },
  {
    id: 'L10', domain: 3, step: 'Lesson 10', duration: '8分',
    title: '運用・自動化・アプリ統合サービス',
    subtitle: '監視・コードによる構築(IaC)・疎結合メッセージングの鉄板サービス',
    analogy: 'システムの心拍数や体温計が「CloudWatch」、同じ設計図から何軒でも同じ家を自動建築するのが「CloudFormation」、注文票を並べて厨房がパンクしないようにする伝票ボックスが「SQS」、全員に一斉連絡する館内放送が「SNS」です。',
    sections: [
      {
        heading: '監視・自動化・運用管理',
        type: 'table',
        headers: ['サービス', '役割', '試験での覚え方'],
        rows: [
          ['Amazon CloudWatch', 'メトリクス監視・ログ収集・アラーム', 'CPU使用率やメモリ等の「パフォーマンス監視」と閾値アラーム発報'],
          ['AWS CloudFormation', 'Infrastructure as Code (IaC)', 'JSON/YAMLテンプレートでVPCやEC2をコードで自動構築・再現（同じ環境を複製）'],
          ['AWS Systems Manager', '複数サーバーの一元運用・パッチ管理', 'SSH不要で接続(Session Manager)、OSパッチ自動適用、設定値管理(Parameter Store)'],
          ['AWS Health Dashboard', 'AWS側の障害・メンテナンス通知', 'AWSサービス全体の稼働状況や自分のアカウントに影響するメンテナンス情報を確認'],
          ['AWS Service Catalog', '承認済みITサービスのカタログ配布', 'ガバナンスを保ちつつ社内で承認されたCloudFormation構成だけを使わせる']
        ]
      },
      {
        heading: 'アプリケーション統合（疎結合アーキテクチャ）',
        type: 'bullets',
        items: [
          '<strong>Amazon SQS（キュー）</strong>：メッセージを順番に一時保管し、処理側が自分のペースで取り出す（プル型）。システム同士を「疎結合（Decoupling）」にして障害連鎖を防ぐ！',
          '<strong>Amazon SNS（通知）</strong>：1つのイベントをメール・SMS・Lambdaなど複数の購読者へ「一斉配信（Pub/Sub・プッシュ型）」する。',
          '<strong>Amazon EventBridge</strong>：AWSサービスやSaaSのイベントをルールで振り分けるサーバーレス・イベントバス。',
          '<strong>AWS Step Functions</strong>：複数のLambdaなどを視覚的なワークフロー（フローチャート）で順番に実行制御。'
        ]
      }
    ],
    tip: '「パフォーマンス監視（CPU等）＝CloudWatch」「誰がAPIを叩いたか（監査）＝CloudTrail」「設定変更の記録＝AWS Config」の3兄弟は試験でほぼ毎回出題されます！',
    miniQuiz: [
      {
        q: 'JSONまたはYAMLのテンプレートファイルを使って、複数のAWSリージョンに同一のインフラ環境を再現性高く自動構築できるサービスは？',
        options: ['AWS CloudTrail', 'AWS CloudFormation', 'AWS Elastic Beanstalk', 'AWS Config'],
        answer: 1,
        explain: 'テンプレート（コード）でAWSインフラを自動プロビジョニングするIaCサービスはAWS CloudFormationです。'
      },
      {
        q: 'Webサーバーと処理サーバーの間を切り離し（疎結合）、急激な注文リクエストを一時的にキューへ蓄えて順番に処理するためのサービスは？',
        options: ['Amazon SNS', 'Amazon SQS', 'Amazon SES', 'AWS Step Functions'],
        answer: 1,
        explain: 'メッセージキューによりコンポーネント間を疎結合にし、処理漏れやスパイク負荷を吸収するのはAmazon SQSです。'
      }
    ]
  },
  {
    id: 'L11', domain: 4, step: 'Lesson 11', duration: '8分',
    title: 'AWSの料金体系とEC2購入オプション',
    subtitle: 'AWS料金の3大要素と、最大90%割引を使い分けるEC2の買い方',
    analogy: 'ホテルの予約と同じです。当日ふらっと泊まるのが「オンデマンド（自由だが定価）」、1年・3年の長期契約で安くするのが「リザーブド / Savings Plans」、空室を格安で借りる代わりにお客さんが来たら退室するのが「スポットインスタンス」です。',
    sections: [
      {
        heading: 'AWS料金の基本3原則',
        type: 'bullets',
        items: [
          '<strong>① コンピューティング</strong>：使った時間（秒/時間）に応じて課金。',
          '<strong>② ストレージ</strong>：保存したデータ容量（GB）に応じて課金。',
          '<strong>③ アウトバウンドデータ転送</strong>：<strong>AWSの外（インターネット）へ出ていくデータ転送に課金</strong>。※重要：AWSへ入ってくるデータ（インバウンド）や同一AZ内の転送は原則<strong>無料</strong>！'
        ]
      },
      {
        heading: 'EC2の5つの購入オプション（割引率と用途を暗記！）',
        type: 'table',
        headers: ['オプション', '割引イメージ', '最適なユースケース'],
        rows: [
          ['オンデマンド', '定価（初期費用なし）', '短期間、予測不可能なワークロード、最初の開発・テスト（中断不可）'],
          ['Savings Plans', '最大72%OFF（1年/3年）', '「1時間あたり$◯◯使う」と金額コミット。EC2だけでなくFargate・Lambdaにも柔軟に適用可能！'],
          ['リザーブドインスタンス (RI)', '最大72%OFF（1年/3年）', '定常的にずっと動く予測可能なワークロード（全額前払いが最も割引率が高い）'],
          ['スポットインスタンス', '最大90%OFF', 'AWSの余剰キャパシティを格安利用。<strong>2分前通知で中断される可能性あり</strong>。バッチ処理・ステートレス処理向け'],
          ['Dedicated Hosts（専有ホスト）', '物理サーバー丸ごと占有', '既存のソフトウェアライセンス（BYOL：コア単位契約等）や厳格なコンプライアンス要件']
        ]
      },
      {
        heading: 'AWS無料利用枠（Free Tier）の3タイプ',
        type: 'bullets',
        items: [
          '<strong>常に無料（Always Free）</strong>：期限なし（例：Lambda月100万リクエスト、DynamoDB 25GB）。',
          '<strong>12か月間無料 / クレジット枠</strong>：新規アカウント作成後の一定期間・クレジット範囲でEC2やS3等を試用可能。',
          '<strong>トライアル（短期試用）</strong>：30日間や特定回数だけ無料（例：Amazon Inspector、GuardDuty、Macie等）。'
        ]
      }
    ],
    tip: '「中断しても再開できるバッチ処理で最安値」→ スポット、「既存ライセンス（BYOL）で物理サーバー占有」→ Dedicated Hosts、「柔軟にEC2・Fargate・Lambdaへ割引適用」→ Compute Savings Plans！',
    miniQuiz: [
      {
        q: '中断されても後から再開できる大規模なデータ解析バッチ処理を、可能な限り最安値で実行したい場合に最適なEC2購入オプションは？',
        options: ['オンデマンドインスタンス', 'リザーブドインスタンス', 'スポットインスタンス', 'Dedicated Hosts'],
        answer: 2,
        explain: 'スポットインスタンスは2分前通知で中断されるリスクがある代わりに、最大90%割引で最も安価に利用できます。'
      },
      {
        q: 'AWSにおけるデータ転送の課金ルールとして正しいものはどれですか？',
        options: ['インターネットからAWSへの受信（インバウンド）は常に高額課金される', 'AWSからインターネットへの送信（アウトバウンド）が課金対象で、インバウンドは原則無料', 'データ転送は送受信ともにすべて無料である', '同じAZ内の転送が最も高額である'],
        answer: 1,
        explain: 'AWSではインターネットからのデータ取り込み（インバウンド）は原則無料で、AWSから外への送信（アウトバウンド）に対して課金されます。'
      }
    ]
  },
  {
    id: 'L12', domain: 4, step: 'Lesson 12', duration: '9分',
    title: 'コスト管理ツールと2026年最新サポートプラン',
    subtitle: '請求・見積もりツールの使い分けと、2026年刷新の最新AWSサポート体系を完全攻略',
    analogy: '旅行に例えると、出発前の旅費シミュレーションが「Pricing Calculator」、帰宅後のレシート分析が「Cost Explorer」、予算オーバーしそうな時のアラームが「AWS Budgets」、家族全員分の請求を1枚にまとめて家族割を受けるのが「AWS Organizations（一括請求）」です。',
    sections: [
      {
        heading: 'コスト管理・請求ツールの使い分け（超頻出！）',
        type: 'table',
        headers: ['ツール名', 'いつ使う？', '試験キーワード'],
        rows: [
          ['AWS Pricing Calculator', '構築「前」の見積もり', 'これからAWSに移行・構築する際の月額コストを事前試算'],
          ['AWS Cost Explorer', '利用「後」の可視化・予測', '過去13か月のコスト推移グラフ分析と今後12か月の利用予測'],
          ['AWS Budgets', '予算設定とアラート通知', '設定した金額・使用量を超えた（または超えそうな）時にメール/SNS通知'],
          ['AWS Cost & Usage Report (CUR)', '最も詳細な明細データ', '時間単位・リソース単位の詳細な請求CSV/ParquetをS3へ出力'],
          ['AWS Organizations（一括請求）', '複数アカウントの合算請求', '1つの請求書にまとめ、複数アカウントの使用量を合算してボリュームディスカウント獲得＆RI/SP共有'],
          ['コスト配分タグ', '部署・プロジェクト別の集計', '「Dept: Sales」等のタグを付けてプロジェクトごとの費用を可視化'],
          ['AWS Trusted Advisor', '自動ベストプラクティス診断', '5領域（コスト最適化・パフォーマンス・セキュリティ・耐障害性・サービス制限）の自動改善提案']
        ]
      },
      {
        heading: '【2026年最新】AWSサポートプラン比較（CLF-C02新ガイド対応！）',
        type: 'table',
        headers: ['プラン名', '月額目安', 'クリティカル応答', '主な特徴'],
        rows: [
          ['Basic Support', '無料', '技術サポートなし', '請求・アカウントサポート、ドキュメント、AWS Health Dashboard、Trusted Advisor基本チェック'],
          ['AWS Business Support+', '$29〜', '30分以内', '本番環境の最小推奨。24/7技術サポート、生成AIサポート、Trusted Advisor 500+全チェック、AWS Support API'],
          ['AWS Enterprise Support', '$5,000〜', '15分以内', '専任の<strong>TAM（テクニカルアカウントマネージャー）</strong>、プロアクティブガイダンス、インフラストラクチャイベント管理'],
          ['AWS Unified Operations', '$50,000〜', '5分以内', 'ミッションクリティカル向け最上位。TAM＋専門エンジニア等の<strong>専任チーム</strong>による包括的運用支援']
        ]
      },
      {
        heading: '過渡期の試験対策メモ（旧サポートプランとの対応）',
        type: 'bullets',
        items: [
          'AWSは2025年末〜2026年にかけてサポートプランを刷新しました（旧 Developer / Business / Enterprise On-Ramp は2027年1月終了予定）。',
          '2026年最新のCLF-C02試験ガイドでは <strong>Basic / AWS Business Support+ / AWS Enterprise Support / AWS Unified Operations</strong> の4体系が記載されています。',
          '「専任TAM（Technical Account Manager）が付く最初のプラン」は引き続き <strong>AWS Enterprise Support</strong>、「本番環境向けの最小推奨＆Support API/Trusted Advisorフルチェック」は <strong>AWS Business Support+</strong>、「最上位5分応答＆専任チーム」は <strong>AWS Unified Operations</strong> と覚えておけば万全です！'
        ]
      }
    ],
    tip: '「構築前の見積もり＝Pricing Calculator」「過去のグラフ分析＝Cost Explorer」「予算超過アラート＝AWS Budgets」「専任TAM＝Enterprise Support」「一括請求＆ボリューム割引＝AWS Organizations」は鉄板の得点源です！',
    miniQuiz: [
      {
        q: '毎月のAWS利用料が設定した上限金額の80%に達した時点で、自動的にメール通知を受け取りたい場合に使うサービスは？',
        options: ['AWS Pricing Calculator', 'AWS Cost Explorer', 'AWS Budgets', 'AWS Cost & Usage Report'],
        answer: 2,
        explain: 'カスタムの予算（コスト・使用量）を設定し、閾値を超過または超過予測された時にアラート通知を送るのはAWS Budgetsです。'
      },
      {
        q: '2026年現在のAWSサポートプランにおいて、専任のテクニカルアカウントマネージャー（TAM）と15分以内のクリティカル応答が初めて含まれるプランはどれですか？',
        options: ['Basic Support', 'AWS Business Support+', 'AWS Enterprise Support', 'AWS Unified Operations'],
        answer: 2,
        explain: '専任TAMと15分以内のビジネスクリティカル応答が含まれるのはAWS Enterprise Supportです（Business Support+は30分以内・TAMなし、Unified Operationsは5分以内・専任チーム付き）。'
      }
    ]
  }
];

// =========================================================================
// 3. AWS SERVICE ENCYCLOPEDIA (56 Core CLF-C02 Services)
// =========================================================================
const SERVICE_CATEGORIES = [
  'すべて', 'コンピューティング', 'ストレージ', 'データベース', 'ネットワーク', 'セキュリティ', '運用・自動化・統合', 'コスト管理・移行', 'AI・データ分析'
];

const SERVICES = [
  // コンピューティング
  { name: 'Amazon EC2', cat: 'コンピューティング', domain: 3, short: 'AWSの基本となる仮想サーバー（IaaS）', detail: 'OSやスペックを自由に選び数分で起動。従量課金・Savings Plans・スポットなど多彩な購入方法がある。', keywords: ['仮想サーバー', 'IaaS', 'インスタンスタイプ', 'ゲストOSは顧客責任'] },
  { name: 'AWS Lambda', cat: 'コンピューティング', domain: 3, short: 'サーバー管理不要のイベント駆動実行基盤', detail: 'コードをアップロードするだけで自動実行・自動スケール。実行時間（ミリ秒）と回数分だけ課金（最大15分）。', keywords: ['サーバーレス', 'イベント駆動', '自動スケール', '短時間処理'] },
  { name: 'Amazon ECS', cat: 'コンピューティング', domain: 3, short: 'AWS独自のDockerコンテナ管理サービス', detail: 'Dockerコンテナの起動・停止・スケールを簡単に管理。EC2またはFargate上で動かせる。', keywords: ['コンテナ', 'Docker', 'オーケストレーション'] },
  { name: 'Amazon EKS', cat: 'コンピューティング', domain: 3, short: 'フルマネージドなKubernetesサービス', detail: 'オープンソースのKubernetesを使ってコンテナを大規模運用したいときに選択。', keywords: ['Kubernetes', 'K8s', 'コンテナ'] },
  { name: 'AWS Fargate', cat: 'コンピューティング', domain: 3, short: 'コンテナ用のサーバーレス実行エンジン', detail: 'ECSやEKSでコンテナを動かす際、裏側のEC2サーバー管理を一切不要にする。', keywords: ['サーバーレスコンテナ', 'EC2管理不要', 'ECS/EKS連携'] },
  { name: 'AWS Elastic Beanstalk', cat: 'コンピューティング', domain: 3, short: 'コードを置くだけでWeb環境を自動構築（PaaS）', detail: 'EC2・ELB・Auto Scaling・監視まで自動でプロビジョニング。サービス自体の追加料金は無料。', keywords: ['PaaS', 'コードアップロード', 'Webアプリ自動デプロイ'] },
  { name: 'Amazon Lightsail', cat: 'コンピューティング', domain: 3, short: '月額固定で始めやすい初心者向けVPS', detail: '小規模WebサイトやWordPress等を予測可能な定額料金・数クリックで立ち上げられる。', keywords: ['VPS', '月額定額', '小規模サイト', '簡単'] },
  { name: 'Amazon EC2 Auto Scaling', cat: 'コンピューティング', domain: 3, short: '負荷に応じてEC2台数を自動増減', detail: 'アクセス急増時に自動追加（スケールアウト）、減少時に自動削減（スケールイン）。故障機も自動復旧。', keywords: ['弾力性', '自動増減', '故障復旧', '高可用性'] },
  { name: 'Elastic Load Balancing (ELB)', cat: 'コンピューティング', domain: 3, short: '複数サーバーへトラフィックを自動分散', detail: '複数AZのEC2へ負荷を均等分散し単一障害点を排除。HTTP向けALB、超高速TCP向けNLBがある。', keywords: ['負荷分散', 'ALB', 'NLB', '高可用性'] },
  { name: 'AWS Outposts', cat: 'コンピューティング', domain: 3, short: 'AWSの物理ラックを自社データセンターに設置', detail: '超低遅延やデータ現地保管が必要なハイブリッド環境で、オンプレのままAWS APIを利用。', keywords: ['ハイブリッドクラウド', 'オンプレミス設置', '物理ラック'] },
  { name: 'AWS Batch', cat: 'コンピューティング', domain: 3, short: '大量のバッチ計算ジョブを自動並列実行', detail: '数十万件のバッチ処理に必要な計算リソース（スポット等含む）を自動調達して実行。', keywords: ['バッチ処理', '並列計算', 'ジョブスケジュール'] },

  // ストレージ
  { name: 'Amazon S3', cat: 'ストレージ', domain: 3, short: '耐久性99.999999999%のオブジェクトストレージ', detail: '容量無制限。画像・動画・バックアップ・データレイク・静的Webサイトホスティングに万能。', keywords: ['オブジェクトストレージ', 'イレブンナイン', '静的Webサイト', 'ライフサイクル'] },
  { name: 'Amazon EBS', cat: 'ストレージ', domain: 3, short: 'EC2専用の高パフォーマンスブロックストレージ', detail: '仮想ハードディスク（同一AZ内）。OSやDBの保存に使い、S3へスナップショットバックアップ可能。', keywords: ['ブロックストレージ', 'EC2専用', '同一AZ', 'スナップショット'] },
  { name: 'Amazon EFS', cat: 'ストレージ', domain: 3, short: '複数Linux EC2から同時共有できるファイルストレージ', detail: 'NFSプロトコル対応。複数AZのEC2から同時に読み書きでき、容量は自動伸縮。', keywords: ['ファイルストレージ', 'NFS', '複数EC2同時共有', 'Linux'] },
  { name: 'Amazon FSx', cat: 'ストレージ', domain: 3, short: 'Windows / Lustre等の専用フルマネージドファイルシステム', detail: 'Windows共有（SMB/Active Directory連携）ならFSx for Windows、HPC高速処理ならFSx for Lustre。', keywords: ['Windowsファイルサーバー', 'SMB', 'Lustre', 'HPC'] },
  { name: 'AWS Storage Gateway', cat: 'ストレージ', domain: 3, short: 'オンプレミスとAWSストレージをつなぐハイブリッド連携', detail: '社内サーバーからS3等をローカルドライブのように利用できるブリッジ。', keywords: ['ハイブリッドストレージ', 'オンプレミス連携', 'キャッシュ'] },
  { name: 'AWS Snow Family', cat: 'ストレージ', domain: 3, short: '大容量データを物理デバイス郵送でオフライン移行', detail: 'Snowball Edge等を使い、回線が遅い環境から数十TB〜PB級データを安全に移行・エッジ処理。', keywords: ['物理デバイス移行', 'オフライン転送', 'ペタバイト', 'エッジ計算'] },
  { name: 'AWS Backup', cat: 'ストレージ', domain: 3, short: '複数AWSサービスのバックアップを一元管理・自動化', detail: 'EBS、RDS、DynamoDB、EFSなどのバックアップポリシーと保持期間を1か所で集中管理。', keywords: ['バックアップ一元管理', '自動化', 'コンプライアンス'] },

  // データベース
  { name: 'Amazon RDS', cat: 'データベース', domain: 3, short: 'マネージドなリレーショナルDB（SQL）', detail: 'MySQL/PostgreSQL/Oracle/SQL Server等のパッチやバックアップを自動化。マルチAZで高可用性、リードレプリカで読取拡張。', keywords: ['RDB', 'SQL', 'マルチAZ', 'リードレプリカ'] },
  { name: 'Amazon Aurora', cat: 'データベース', domain: 3, short: 'AWS独自開発の超高速・高耐久RDB', detail: 'MySQL/PostgreSQL互換で標準の最大5倍高速。3AZに6コピーを自動複製し障害に極めて強い。', keywords: ['MySQL/PostgreSQL互換', '高速', '3AZ 6コピー', 'マネージドRDB'] },
  { name: 'Amazon DynamoDB', cat: 'データベース', domain: 3, short: '1桁ミリ秒応答のサーバーレスNoSQL', detail: 'キーバリュー・ドキュメント型。アクセス規模に関わらず超高速で自動スケーリング。', keywords: ['NoSQL', 'キーバリュー', '1桁ミリ秒', 'サーバーレス'] },
  { name: 'Amazon ElastiCache', cat: 'データベース', domain: 3, short: 'メモリ上で超高速応答するキャッシュDB', detail: 'Redis（Valkey）/ Memcached対応。頻繁に読まれるデータをメモリにキャッシュしDB負荷を激減。', keywords: ['インメモリキャッシュ', 'Redis', 'Memcached', 'マイクロ秒'] },
  { name: 'Amazon Redshift', cat: 'データベース', domain: 3, short: 'ペタバイト級のデータウェアハウス（BI分析用）', detail: '大量のビジネスデータを列指向で高速集計するOLAP専用データベース。', keywords: ['データウェアハウス', 'DWH', 'OLAP', 'ペタバイト分析'] },
  { name: 'Amazon Neptune', cat: 'データベース', domain: 3, short: 'つながり（関係性）に特化したグラフDB', detail: 'SNSの友人関係、不正検知ネットワーク、レコメンドなど高度な関係性データを高速検索。', keywords: ['グラフデータベース', 'SNS関係性', '不正検知'] },
  { name: 'Amazon DocumentDB', cat: 'データベース', domain: 3, short: 'MongoDB互換のドキュメント指向NoSQL', detail: 'JSON形式のドキュメントデータをそのまま保存・検索できるマネージドDB。', keywords: ['MongoDB互換', 'JSON', 'ドキュメントDB'] },
  { name: 'AWS DMS', cat: 'データベース', domain: 3, short: 'ダウンタイムを最小限に抑えるDB移行サービス', detail: 'オンプレミスDBを稼働させたままAWSへ移行。異種DB（Oracle→Aurora等）はSCTと併用。', keywords: ['DB移行', 'ダウンタイム最小', 'SCT連携'] },

  // ネットワーク
  { name: 'Amazon VPC', cat: 'ネットワーク', domain: 3, short: 'AWS上に構築する自分専用の仮想ネットワーク', detail: 'IPアドレス範囲(CIDR)、パブリック/プライベートサブネット、ルートテーブル、IGW/NAT GWを自在に設計。', keywords: ['仮想ネットワーク', 'サブネット', 'CIDR', '分離'] },
  { name: 'Amazon Route 53', cat: 'ネットワーク', domain: 3, short: '高可用性DNS＆ドメイン登録サービス', detail: 'ドメイン名をIPアドレスへ変換。ヘルスチェックや位置情報ルーティングもサポート。', keywords: ['DNS', 'ドメイン登録', '名前解決', 'ルーティング'] },
  { name: 'Amazon CloudFront', cat: 'ネットワーク', domain: 3, short: '世界中のエッジから高速配信するCDN', detail: '画像・動画・Webコンテンツをユーザー近くのエッジロケーションにキャッシュして低遅延配信。', keywords: ['CDN', 'エッジロケーション', 'キャッシュ', '低レイテンシー'] },
  { name: 'AWS Direct Connect', cat: 'ネットワーク', domain: 3, short: '自社拠点とAWSを結ぶ物理専用線', detail: 'インターネットを経由しないため高速・低遅延・安定かつセキュア。開通に時間がかかる。', keywords: ['物理専用線', '高速安定', 'インターネット非経由'] },
  { name: 'AWS Site-to-Site VPN', cat: 'ネットワーク', domain: 3, short: 'インターネット経由の暗号化VPN接続', detail: '自社とVPCを暗号化トンネルで素早く・安価に接続できるハイブリッド接続方式。', keywords: ['VPN', '暗号化通信', '迅速導入', 'ハイブリッド'] },
  { name: 'Amazon API Gateway', cat: 'ネットワーク', domain: 3, short: 'REST / WebSocket APIの玄関口をフルマネージド提供', detail: '認証・流量制限・キャッシュを管理し、Lambda等のバックエンドへ安全にリクエストを仲介。', keywords: ['API管理', 'サーバーレス入口', 'REST API'] },
  { name: 'AWS Global Accelerator', cat: 'ネットワーク', domain: 3, short: 'AWS専用バックボーン網で世界アクセスを高速化', detail: '静的エニーキャストIPを提供し、キャッシュできない動的通信（TCP/UDP）の経路を最適化。', keywords: ['静的IP', 'グローバル高速化', '非キャッシュ通信'] },
  { name: 'AWS Transit Gateway', cat: 'ネットワーク', domain: 3, short: '多数のVPCとオンプレミスをハブ型で一括接続', detail: 'VPC同士の複雑なメッシュ接続を1つの中心ハブに集約しネットワーク管理をシンプル化。', keywords: ['複数VPC集約', 'ハブ＆スポーク', 'ネットワーク統合'] },

  // セキュリティ
  { name: 'AWS IAM', cat: 'セキュリティ', domain: 2, short: 'AWSリソースへの認証とアクセス権限管理', detail: 'ユーザー・グループ・ロール・ポリシー・MFAで「誰が何をして良いか」を最小権限で制御。', keywords: ['最小権限', 'IAMロール', 'MFA', 'ポリシー'] },
  { name: 'AWS IAM Identity Center', cat: 'セキュリティ', domain: 2, short: '複数アカウントへのシングルサインオン（SSO）', detail: '旧AWS SSO。社員が1回のログインで権限に応じた複数AWSアカウントやSaaSへアクセス可能。', keywords: ['SSO', 'シングルサインオン', '複数アカウントログイン'] },
  { name: 'Amazon Cognito', cat: 'セキュリティ', domain: 2, short: 'Web/モバイルアプリ向けの会員認証機能', detail: '一般消費者向けアプリのサインアップ・サインイン・Google/Apple等のSNSログインを簡単実装。', keywords: ['アプリ会員認証', 'SNSログイン', 'B2Cユーザー管理'] },
  { name: 'AWS Shield', cat: 'セキュリティ', domain: 2, short: 'DDoS攻撃からAWSアプリを自動防御', detail: 'Standardは全顧客に無料で自動適用。Advancedは高度なDDoS保護・24/7専門チーム・コスト保護付き。', keywords: ['DDoS防御', 'Standard無料', 'Advanced'] },
  { name: 'AWS WAF', cat: 'セキュリティ', domain: 2, short: 'Webアプリを狙う攻撃を防ぐファイアウォール', detail: 'SQLインジェクション、XSS、不正ボット、特定国からのアクセスをルールで遮断（CloudFront/ALB等に適用）。', keywords: ['SQLインジェクション', 'XSS', 'HTTP/HTTPSフィルタ'] },
  { name: 'Amazon GuardDuty', cat: 'セキュリティ', domain: 2, short: 'AIで脅威・不正行為を継続的に自動検知', detail: 'CloudTrailやVPCフローログ等を機械学習で分析し、乗っ取りやマイニング等の異常を即座に警告。', keywords: ['脅威検知', '機械学習', '不正アクセス監視'] },
  { name: 'Amazon Inspector', cat: 'セキュリティ', domain: 2, short: 'ソフトウェアの脆弱性や設定不備を自動スキャン', detail: 'EC2・ECRコンテナイメージ・Lambdaに既知の脆弱性(CVE)や意図しないネットワーク公開がないか自動診断。', keywords: ['脆弱性診断', 'CVEスキャン', 'EC2/ECR/Lambda'] },
  { name: 'Amazon Macie', cat: 'セキュリティ', domain: 2, short: 'S3内の個人情報（PII）をAIで自動発見・保護', detail: 'クレジットカード番号・住所・氏名などの機密データがS3に露出していないか自動検出。', keywords: ['PII検出', '個人情報', 'S3機密データ'] },
  { name: 'AWS Security Hub', cat: 'セキュリティ', domain: 2, short: 'セキュリティアラートの一元管理ダッシュボード', detail: 'GuardDuty・Inspector・Macieなどの検出結果を1か所に集約し、セキュリティ基準への準拠度を確認。', keywords: ['統合ダッシュボード', '一元管理', 'コンプライアンスチェック'] },
  { name: 'AWS KMS', cat: 'セキュリティ', domain: 2, short: '暗号化キーを安全に作成・管理するマネージドサービス', detail: 'S3・EBS・RDSなどの保管データ暗号化キーを管理・自動ローテーション。', keywords: ['暗号化キー管理', '保管時暗号化', 'マネージド'] },
  { name: 'AWS Secrets Manager', cat: 'セキュリティ', domain: 2, short: 'DBパスワード等の秘密情報を保管＆自動ローテーション', detail: 'コードにパスワードを直書きするのを防ぎ、定期的にパスワードを自動更新できる。', keywords: ['シークレット管理', 'パスワード自動ローテーション', 'RDS連携'] },
  { name: 'AWS Artifact', cat: 'セキュリティ', domain: 2, short: 'AWSのコンプライアンス監査レポート取得窓口', detail: 'ISO 27001、SOC、PCI DSSなどの第三者監査報告書や契約書（BAA等）をオンデマンドDL。', keywords: ['監査レポート', 'コンプライアンス証明書', '無料ポータル'] },
  { name: 'AWS Certificate Manager (ACM)', cat: 'セキュリティ', domain: 2, short: 'SSL/TLS証明書の無料発行と自動更新', detail: 'CloudFrontやALBでHTTPS通信（転送中の暗号化）を行うための証明書管理を自動化。', keywords: ['SSL/TLS証明書', 'HTTPS', '転送中暗号化', '自動更新'] },

  // 運用・自動化・統合
  { name: 'Amazon CloudWatch', cat: '運用・自動化・統合', domain: 3, short: 'メトリクス・ログ監視とアラーム発報', detail: 'CPU使用率やメモリなどの稼働状況をリアルタイム監視し、閾値超過時に通知やAuto Scalingを起動。', keywords: ['パフォーマンス監視', 'メトリクス', 'ログ', 'アラーム'] },
  { name: 'AWS CloudTrail', cat: '運用・自動化・統合', domain: 2, short: 'AWSアカウント内の全API操作履歴（監査ログ）を記録', detail: '「誰が・いつ・どこから・何の操作をしたか」を記録し、ガバナンス・不正追跡・監査に必須。', keywords: ['API監査ログ', '操作履歴', '誰が変更したか'] },
  { name: 'AWS Config', cat: '運用・自動化・統合', domain: 2, short: 'AWSリソースの設定変更履歴とルール準拠を継続評価', detail: '設定の履歴追跡と「S3暗号化必須」等の社内ルール違反を自動検知。', keywords: ['構成履歴', '設定変更記録', 'ルール準拠評価'] },
  { name: 'AWS CloudFormation', cat: '運用・自動化・統合', domain: 3, short: 'コード（テンプレート）でインフラを自動構築（IaC）', detail: 'JSON/YAMLの設計図から本番・検証など全く同じAWS環境を何度でも自動作成。', keywords: ['IaC', 'テンプレート', 'インフラ自動化', '再現性'] },
  { name: 'AWS Systems Manager', cat: '運用・自動化・統合', domain: 3, short: 'EC2やオンプレサーバーの一元運用・パッチ管理', detail: 'Session ManagerでSSHポート不要の安全接続、Patch ManagerでOSパッチ自動適用、Parameter Storeで設定管理。', keywords: ['パッチ管理', 'SSH不要接続', 'Parameter Store', '運用自動化'] },
  { name: 'Amazon SQS', cat: '運用・自動化・統合', domain: 3, short: 'メッセージを一時保管して疎結合を実現するキュー', detail: '大量のリクエストをキューに蓄え、後続処理が自分のペースで処理。システム間の障害連鎖を防ぐ。', keywords: ['メッセージキュー', '疎結合', 'プル型', 'スパイク吸収'] },
  { name: 'Amazon SNS', cat: '運用・自動化・統合', domain: 3, short: '複数の宛先へ一斉配信する通知サービス（Pub/Sub）', detail: '1つのトピックへの発行で、メール・SMS・Lambda・SQS等へ同時にプッシュ通知。', keywords: ['Pub/Sub', '一斉通知', 'プッシュ型', 'メール/SMS'] },
  { name: 'Amazon EventBridge', cat: '運用・自動化・統合', domain: 3, short: 'イベント駆動アプリをつなぐサーバーレスイベントバス', detail: 'AWSサービスや外部SaaSのイベントをルール判定してLambdaやSQSへ自動ルーティング。', keywords: ['イベントバス', 'SaaS連携', 'ルールルーティング'] },

  // コスト管理・移行
  { name: 'AWS Organizations', cat: 'コスト管理・移行', domain: 4, short: '複数AWSアカウントの一元管理と一括請求', detail: 'SCPによる統制ガードレールと、一括請求によるボリュームディスカウント・RI/SP割引の共有を実現。', keywords: ['一括請求', 'ボリューム割引', 'SCP', '複数アカウント管理'] },
  { name: 'AWS Pricing Calculator', cat: 'コスト管理・移行', domain: 4, short: '構築「前」にAWSの月額料金を事前見積もり', detail: '導入・移行前にサービス構成を入力してコストシミュレーションを行う無料ツール。', keywords: ['事前見積もり', '構築前シミュレーション'] },
  { name: 'AWS Cost Explorer', cat: 'コスト管理・移行', domain: 4, short: '過去コストの可視化と将来の利用額予測', detail: '過去13か月の支出グラフ分析と今後12か月のコスト予測。Savings Plans/RI購入推奨も表示。', keywords: ['グラフ可視化', '過去分析', '将来予測'] },
  { name: 'AWS Budgets', cat: 'コスト管理・移行', domain: 4, short: '予算超過（または予測超過）でアラート通知', detail: '金額や使用量の上限を設定し、超えた/超えそうなときにメールやSNSで自動通知・アクション実行。', keywords: ['予算アラート', '閾値通知', '使いすぎ防止'] },
  { name: 'AWS Trusted Advisor', cat: 'コスト管理・移行', domain: 4, short: '5つの柱でアカウントを自動診断し改善提案', detail: 'コスト最適化・パフォーマンス・セキュリティ・耐障害性・サービス制限を自動チェック（Business Support+以上で全チェック解放）。', keywords: ['ベストプラクティス診断', '5領域チェック', '改善提案'] },

  // AI・データ分析
  { name: 'Amazon Athena', cat: 'AI・データ分析', domain: 3, short: 'S3のデータにそのままSQLクエリを実行', detail: 'サーバー不要でS3上のCSV/JSON/Parquetを標準SQLで分析。スキャンしたデータ量のみ課金。', keywords: ['S3直接SQL', 'サーバーレス分析', 'スキャン量課金'] },
  { name: 'Amazon QuickSight', cat: 'AI・データ分析', domain: 3, short: 'クラウドネイティブなサーバーレスBIツール', detail: '売上やログデータをインタラクティブなグラフ・ダッシュボードで可視化し社内共有。', keywords: ['BIツール', 'ダッシュボード', 'データ可視化'] },
  { name: 'Amazon Bedrock', cat: 'AI・データ分析', domain: 3, short: '生成AIの基盤モデル（FM）をAPIで簡単利用', detail: 'インフラ管理なしでClaudeやLlama、Titan等の生成AIモデルを安全にアプリへ組み込める。', keywords: ['生成AI', '基盤モデル', 'サーバーレスAPI', 'RAG'] },
  { name: 'Amazon SageMaker', cat: 'AI・データ分析', domain: 3, short: '機械学習モデルの構築・学習・デプロイ統合基盤', detail: 'データ準備からモデルトレーニング、本番推論エンドポイント運用まで一気通貫で支援。', keywords: ['機械学習プラットフォーム', 'モデル学習', 'MLOps'] },
  { name: 'Amazon Rekognition / Comprehend / Textract', cat: 'AI・データ分析', domain: 3, short: '学習済みAI API群（画像・自然言語・文書OCR）', detail: 'Rekognition＝画像/動画認識、Comprehend＝文章感情/NLP分析、Textract＝帳票OCR抽出、Transcribe＝音声→文字、Polly＝文字→音声、Translate＝翻訳、Lex＝チャットボット。', keywords: ['画像認識', '自然言語処理', 'OCR', '音声変換'] }
];

// =========================================================================
// 4. CONFUSING SERVICE COMPARISONS (8 Exam Traps)
// =========================================================================
const COMPARISONS = [
  {
    title: '監視・監査の3兄弟：CloudWatch vs CloudTrail vs AWS Config',
    tag: '超頻出・最優先',
    rows: [
      ['Amazon CloudWatch', 'パフォーマンス監視（何をどれくらい使っている？）', 'CPU使用率、メモリ、アプリログ収集、アラーム発報'],
      ['AWS CloudTrail', 'API操作履歴・監査（誰がいつ操作した？）', '「誰がEC2を削除したか」等の証跡、セキュリティ監査'],
      ['AWS Config', '設定変更履歴とルール準拠（構成はどう変わった？）', '設定タイムライン記録、「暗号化なしS3」等の違反検知']
    ]
  },
  {
    title: 'VPCファイアウォール：セキュリティグループ vs ネットワークACL',
    tag: 'ネットワーク頻出',
    rows: [
      ['セキュリティグループ (SG)', 'EC2などのインスタンス単位 / ステートフル', '許可ルールのみ設定可（明示的拒否は不可）。戻りの通信は自動許可'],
      ['ネットワークACL (NACL)', 'サブネット単位 / ステートレス', '許可と拒否の両方を番号順に評価。戻りの通信も明示ルールが必要']
    ]
  },
  {
    title: 'セキュリティ防御・検知 5大サービスの使い分け',
    tag: 'ドメイン2鉄板',
    rows: [
      ['AWS Shield', 'DDoS攻撃からの保護', 'ネットワーク層/トランスポート層の大規模攻撃防御（Standardは自動無料）'],
      ['AWS WAF', 'Webアプリの攻撃ブロック', 'SQLインジェクション・XSS・不正IPブロック（CloudFront/ALBに適用）'],
      ['Amazon GuardDuty', '脅威・不正アクセスのAI検知', 'ログを継続分析し乗っ取りやマイニング等の異常を検知'],
      ['Amazon Inspector', '脆弱性の自動診断', 'EC2・コンテナ・Lambdaのソフト脆弱性(CVE)スキャン'],
      ['Amazon Macie', 'S3の個人情報(PII)発見', 'S3バケット内のクレカ番号・個人情報をAIで自動検出']
    ]
  },
  {
    title: 'ストレージ3兄弟：S3 vs EBS vs EFS',
    tag: 'ドメイン3鉄板',
    rows: [
      ['Amazon S3', 'オブジェクトストレージ（HTTP経由）', '画像・動画・バックアップ・静的サイト。容量無制限、耐久性99.999999999%'],
      ['Amazon EBS', 'ブロックストレージ（仮想ディスク）', '1台のEC2にアタッチ（同一AZ）。OSや高速DBデータ向け'],
      ['Amazon EFS', 'ファイルストレージ（共有フォルダ/NFS）', '複数のLinux EC2（複数AZ）から同時に読み書き共有']
    ]
  },
  {
    title: 'データベース使い分け：RDS vs Aurora vs DynamoDB vs Redshift vs ElastiCache',
    tag: 'DB選択問題',
    rows: [
      ['Amazon RDS', 'リレーショナルDB (SQL)', 'MySQL/PostgreSQL/Oracle/SQL Server等をマネージド運用'],
      ['Amazon Aurora', '超高速リレーショナルDB', 'MySQL/PostgreSQL互換、最大5倍高速、3AZに6コピー'],
      ['Amazon DynamoDB', 'NoSQL（キーバリュー）', 'サーバーレス・1桁ミリ秒・自動スケール。柔軟なスキーマ'],
      ['Amazon Redshift', 'データウェアハウス (OLAP)', 'ペタバイト級の履歴データをSQLで高速BI集計'],
      ['Amazon ElastiCache', 'インメモリキャッシュ', 'Redis/Memcachedで頻出クエリをマイクロ秒応答']
    ]
  },
  {
    title: 'コスト管理4ツール：Pricing Calculator vs Cost Explorer vs Budgets vs Trusted Advisor',
    tag: 'ドメイン4鉄板',
    rows: [
      ['AWS Pricing Calculator', '使う「前」の見積もり', '移行・構築前の月額料金シミュレーション'],
      ['AWS Cost Explorer', '使った「後」の可視化・予測', '過去13か月のグラフ分析と将来12か月のコスト予測'],
      ['AWS Budgets', '予算アラート通知', '上限金額・使用量を超過（または予測超過）した時に通知'],
      ['AWS Trusted Advisor', 'アカウント全体の自動診断', 'コスト最適化・セキュリティ等5分野のベストプラクティス提案']
    ]
  },
  {
    title: '疎結合メッセージング：SQS vs SNS vs EventBridge',
    tag: 'アーキテクチャ',
    rows: [
      ['Amazon SQS', 'メッセージキュー（プル型）', '処理を順番に蓄えて受け手が自分のペースで処理。疎結合の主役'],
      ['Amazon SNS', 'トピック通知（Pub/Sub・プッシュ型）', '1つのイベントをメール・SMS・Lambdaなど複数購読者へ一斉送信'],
      ['Amazon EventBridge', 'サーバーレスイベントバス', 'AWSや外部SaaSのイベントを条件フィルタして各サービスへ連携']
    ]
  },
  {
    title: 'EC2割引比較：Savings Plans vs リザーブド vs スポット',
    tag: '料金最適化',
    rows: [
      ['Savings Plans', '1年/3年の「時間あたり金額」コミット（最大72%OFF）', 'インスタンスファミリー変更やFargate/Lambdaにも柔軟適用（Compute SP）'],
      ['リザーブド (RI)', '1年/3年の特定インスタンス契約（最大72%OFF）', '定常稼働の予測可能なEC2/RDS向け（全額前払いが最安）'],
      ['スポットインスタンス', '余剰枠の激安利用（最大90%OFF）', '2分前通知で中断リスクあり。中断OKのバッチ処理・分析に最適']
    ]
  }
];

// =========================================================================
// 5. FLASHCARDS (60 High-Yield Exam Cards across D1–D4)
// =========================================================================
const FLASHCARDS = [
  // Domain 1 (14 cards)
  { id: 'F01', domain: 1, front: 'AWSクラウドの6つのメリットは？', back: '①固定費を変動費に ②規模の経済 ③キャパシティ予測不要 ④スピードと俊敏性 ⑤データセンター運用からの解放 ⑥数分で世界中へデプロイ', hint: 'CapEx→OpEx / Elasticity / Agility' },
  { id: 'F02', domain: 1, front: '弾力性（Elasticity）と俊敏性（Agility）の違いは？', back: '弾力性＝需要に応じてリソースを自動で拡大・縮小する能力。俊敏性＝必要なITリソースを数分で調達し素早く実験・開発できる能力。', hint: '自動伸縮＝弾力性 / 開発スピード＝俊敏性' },
  { id: 'F03', domain: 1, front: 'Well-Architected Framework の6つの柱は？', back: '①運用上の優秀性 ②セキュリティ ③信頼性 ④パフォーマンス効率 ⑤コスト最適化 ⑥持続可能性（Sustainability）', hint: '6番目の柱「持続可能性」が超頻出！' },
  { id: 'F04', domain: 1, front: '「小さな可逆的変更を頻繁に行い、コードとして運用する」はどの柱？', back: '運用上の優秀性（Operational Excellence）', hint: 'IaC・手順書・障害から学ぶ' },
  { id: 'F05', domain: 1, front: '「障害から自動復旧し、水平スケールで可用性を高める」はどの柱？', back: '信頼性（Reliability）', hint: '自動復旧・マルチAZ・障害テスト' },
  { id: 'F06', domain: 1, front: '「環境負荷・CO2排出量とエネルギー消費を最小化する」はどの柱？', back: '持続可能性（Sustainability）', hint: '省エネ・ハードウェア利用率最大化' },
  { id: 'F07', domain: 1, front: 'AWS CAF（クラウド導入フレームワーク）の6つのパースペクティブは？', back: 'ビジネス系3つ：ビジネス・ピープル・ガバナンス。テクノロジー系3つ：プラットフォーム・セキュリティ・オペレーション。', hint: '組織全体でクラウド導入を進める枠組み' },
  { id: 'F08', domain: 1, front: '移行戦略7R：Rehost（リホスト）とは？', back: '「リフト＆シフト」。既存アプリを変更せずにそのままAWS（EC2等）へ移行する最も速い戦略。', hint: '変更なし＝Rehost' },
  { id: 'F09', domain: 1, front: '移行戦略7R：Replatform（リプラットフォーム）とは？', back: '「リフト＆リシェイプ」。アプリの核は変えず、DBをAmazon RDSにするなど一部をマネージド化して小規模最適化する戦略。', hint: '少し改善して移行＝Replatform' },
  { id: 'F10', domain: 1, front: '移行戦略7R：Refactor（リファクタリング）とは？', back: 'サーバーレスやマイクロサービス等、クラウドネイティブな構造へアプリを本格的に作り変える戦略。', hint: 'アーキテクチャ再設計＝Refactor' },
  { id: 'F11', domain: 1, front: '移行戦略7R：Repurchase（リパーチェス）とは？', back: '「ドロップ＆ショップ」。既存の自社システムを廃止し、SaaS製品など別製品へ買い替える戦略。', hint: 'SaaSへの乗り換え＝Repurchase' },
  { id: 'F12', domain: 1, front: '疎結合（Loosely Coupled）アーキテクチャの目的は？', back: 'コンポーネント同士の依存関係を減らし、1つの障害がシステム全体に連鎖するのを防ぐこと（SQS等を活用）。', hint: '単一障害点の排除・障害影響の局所化' },
  { id: 'F13', domain: 1, front: 'スケールアップ（垂直）とスケールアウト（水平）の違いは？', back: 'スケールアップ＝1台のサーバー性能を上げる。スケールアウト＝サーバーの台数を増やす（クラウドでは水平スケールが推奨）。', hint: '台数を増やす＝水平（スケールアウト）' },
  { id: 'F14', domain: 1, front: 'ハイブリッドクラウドとは？', back: 'オンプレミス（自社データセンター）とAWSクラウドを接続して併用するデプロイモデル。', hint: 'Direct Connect / VPN / Outposts / Storage Gateway' },

  // Domain 2 (16 cards)
  { id: 'F15', domain: 2, front: 'AWS責任共有モデルにおける「AWSの責任」とは？', back: 'クラウド「の」セキュリティ（Security OF the Cloud）：物理データセンター、ハードウェア、ネットワーク基盤、仮想化層（ハイパーバイザー）。', hint: '物理・基盤・ハイパーバイザー＝AWS' },
  { id: 'F16', domain: 2, front: 'AWS責任共有モデルにおける「顧客の責任」とは？', back: 'クラウド「内」のセキュリティ（Security IN the Cloud）：顧客データ、IAMアクセス管理、暗号化設定、ネットワーク設定(SG/NACL)、EC2のゲストOSパッチ。', hint: 'データ・IAM・暗号化・EC2ゲストOS＝顧客' },
  { id: 'F17', domain: 2, front: 'EC2とRDSで「OSパッチ適用」の責任はどう違う？', back: 'EC2（IaaS）のゲストOSパッチは「顧客の責任」。RDS（マネージドDB）のOS・DBエンジンパッチは「AWSの責任」。', hint: 'サービスがマネージドになるほどAWS責任が増える' },
  { id: 'F18', domain: 2, front: 'AWSルートユーザーのベストプラクティスは？', back: '①必ずMFAを有効化 ②アクセスキーを作成しない ③日常業務では使わずIAMユーザー/ロールを使用する。', hint: '普段使い厳禁＋MFA必須' },
  { id: 'F19', domain: 2, front: 'IAMロールを使うべき代表的なシーンは？', back: 'EC2やLambdaなどのAWSサービスに一時的な権限を渡すとき、または別アカウントや外部IDから一時アクセスするとき（長期キー不要）。', hint: '一時的認証情報（STS）' },
  { id: 'F20', domain: 2, front: '最小権限の原則（Principle of Least Privilege）とは？', back: 'ユーザーやサービスには「業務の遂行に必要最小限の権限だけ」を付与するというセキュリティ原則。', hint: '最初は権限ゼロ→必要な分だけ許可' },
  { id: 'F21', domain: 2, front: 'AWS Shield（Standard / Advanced）の役割は？', back: 'DDoS攻撃からの防御。Standardは全AWS顧客に無料・自動適用。Advancedは有料で24/7専門チーム(SRT)とDDoSコスト保護を提供。', hint: 'DDoS攻撃＝Shield' },
  { id: 'F22', domain: 2, front: 'AWS WAF の役割と主な対象は？', back: 'Webアプリケーションファイアウォール。SQLインジェクションやXSSなどのHTTP/HTTPS攻撃を防御（CloudFront・ALB・API Gatewayに適用）。', hint: 'SQLインジェクション / XSS＝WAF' },
  { id: 'F23', domain: 2, front: 'Amazon GuardDuty の役割は？', back: '機械学習を用いてアカウントの異常な動作・不正アクセス・仮想通貨マイニングなどの脅威を継続的に自動検知するサービス。', hint: 'AI脅威検知＝GuardDuty' },
  { id: 'F24', domain: 2, front: 'Amazon Inspector の役割は？', back: 'EC2・コンテナイメージ(ECR)・Lambdaのソフトウェア脆弱性（CVE）や意図しないネットワーク露出を自動スキャン・評価するサービス。', hint: '脆弱性診断＝Inspector' },
  { id: 'F25', domain: 2, front: 'Amazon Macie の役割は？', back: '機械学習を使い、Amazon S3バケット内に保存された個人情報（PII）や機密データを自動検出・保護するサービス。', hint: 'S3の個人情報(PII)検出＝Macie' },
  { id: 'F26', domain: 2, front: 'AWS Security Hub の役割は？', back: 'GuardDuty・Inspector・Macieなどのセキュリティ検出結果を1か所に統合し、セキュリティ基準への準拠状況を一元管理するダッシュボード。', hint: '警告の一元集約＝Security Hub' },
  { id: 'F27', domain: 2, front: 'AWS Artifact の役割は？', back: 'ISO・SOC・PCI DSSなどのAWSコンプライアンス監査レポートやオンライン契約書（BAA等）をオンデマンドでダウンロードできる無料ポータル。', hint: 'コンプライアンスレポート取得＝Artifact' },
  { id: 'F28', domain: 2, front: 'AWS KMS と AWS CloudHSM の違いは？', back: 'KMS＝AWSマネージドな暗号化キー管理サービス（共有ハードウェア）。CloudHSM＝顧客専用の物理ハードウェアモジュール（単一テナント・厳格規制向け）。', hint: '専用物理HSMが必要ならCloudHSM' },
  { id: 'F29', domain: 2, front: 'AWS Secrets Manager の最大の特徴は？', back: 'DBパスワードやAPIキーを安全に保管し、スケジュールに従って「自動ローテーション（定期変更）」できる点。', hint: 'パスワード保管＋自動ローテーション' },
  { id: 'F30', domain: 2, front: 'AWS CloudTrail と AWS Config の違いは？', back: 'CloudTrail＝「誰がいつどのAPIを実行したか」の操作監査ログ。Config＝「リソースの設定がどう変化したか」の構成履歴とルール準拠チェック。', hint: '操作履歴＝CloudTrail / 構成履歴＝Config' },

  // Domain 3 (20 cards)
  { id: 'F31', domain: 3, front: 'リージョン選定時に考慮すべき4つの要素は？', back: '①コンプライアンス（データ主権・法規制） ②ユーザーとの近さ（低遅延） ③利用可能なAWSサービス ④料金。', hint: '法律・遅延・サービス・料金' },
  { id: 'F32', domain: 3, front: 'アベイラビリティーゾーン（AZ）とは？', back: '1つのリージョン内にある、電源・冷却・物理距離が分離された1つ以上の独立データセンター群。複数AZ配置で高可用性を実現。', hint: 'マルチAZ＝高可用性の基本' },
  { id: 'F33', domain: 3, front: 'エッジロケーションの役割と代表的な利用サービスは？', back: 'ユーザーに最も近い拠点にコンテンツをキャッシュし低遅延で配信する施設。Amazon CloudFront（CDN）やRoute 53で利用。', hint: 'CDNキャッシュ＝CloudFront＋エッジロケーション' },
  { id: 'F34', domain: 3, front: 'セキュリティグループとネットワークACLの違いは？', back: 'SG＝インスタンス単位・ステートフル・許可のみ。NACL＝サブネット単位・ステートレス・許可と拒否の両方。', hint: 'SGはステートフル許可のみ / NACLはサブネット単位拒否OK' },
  { id: 'F35', domain: 3, front: 'AWS Direct Connect と Site-to-Site VPN の違いは？', back: 'Direct Connect＝物理専用線（高速・安定・ネット非経由・開通に時間）。VPN＝インターネット経由の暗号化接続（安価・すぐ開通）。', hint: '専用線＝Direct Connect / 即時暗号化＝VPN' },
  { id: 'F36', domain: 3, front: 'Amazon Route 53 の役割は？', back: '高可用性でスケーラブルなクラウドDNSサービス（ドメイン名⇔IPアドレス変換、ドメイン登録、ヘルスチェック）。', hint: 'DNSといえばRoute 53（ポート番号53由来）' },
  { id: 'F37', domain: 3, front: 'AWS Lambda の特徴は？', back: 'サーバー管理不要（サーバーレス）のイベント駆動コンピューティング。実行時間（ミリ秒単位）とリクエスト数のみ課金。', hint: 'サーバーレス・イベント駆動・最大15分' },
  { id: 'F38', domain: 3, front: 'AWS Fargate の役割は？', back: 'Amazon ECSやEKSでコンテナを実行するとき、裏側のEC2サーバーのプロビジョニング・管理を不要にするサーバーレス実行基盤。', hint: 'コンテナ×サーバーレス＝Fargate' },
  { id: 'F39', domain: 3, front: 'AWS Elastic Beanstalk の役割は？', back: 'Webアプリのコードをアップロードするだけで、EC2・ELB・Auto Scaling・監視等を自動構築・管理してくれるPaaS（追加料金無料）。', hint: 'コードだけ渡してWeb自動構築＝Beanstalk' },
  { id: 'F40', domain: 3, front: 'Amazon S3 の耐久性（Durability）は？', back: '99.999999999%（イレブンナイン）。リージョン内の複数AZにデータを自動複製して極めて高い耐久性を実現。', hint: '9が11個（イレブンナイン）' },
  { id: 'F41', domain: 3, front: 'アクセスパターンが不明・変動するデータに最適なS3クラスは？', back: 'S3 Intelligent-Tiering（アクセス頻度を自動監視し最適なコスト階層へ自動移動）。', hint: 'アクセス頻度不明＝Intelligent-Tiering' },
  { id: 'F42', domain: 3, front: '最も低コストなS3長期アーカイブクラスは？', back: 'S3 Glacier Deep Archive（年1〜2回の参照、取り出し12時間程度、法定保存データに最適）。', hint: '最安アーカイブ＝Glacier Deep Archive' },
  { id: 'F43', domain: 3, front: 'Amazon EBS と Amazon EFS の使い分けは？', back: 'EBS＝1台のEC2につなぐ仮想ディスク（同一AZ・ブロック）。EFS＝複数のLinux EC2から同時マウントできる共有フォルダ（複数AZ・ファイル）。', hint: '1台専用＝EBS / 複数台同時共有＝EFS' },
  { id: 'F44', domain: 3, front: 'Amazon RDS のマルチAZ配置とリードレプリカの目的の違いは？', back: 'マルチAZ＝障害時の自動フェイルオーバー（高可用性）。リードレプリカ＝読み取りクエリを分散して性能向上（スケーラビリティ）。', hint: '高可用性＝マルチAZ / 読取高速化＝リードレプリカ' },
  { id: 'F45', domain: 3, front: 'Amazon DynamoDB の特徴は？', back: 'フルマネージド＆サーバーレスなNoSQL（キーバリュー/ドキュメント型）。規模に関わらず1桁ミリ秒の超低遅延。', hint: 'NoSQL・サーバーレス・1桁ミリ秒' },
  { id: 'F46', domain: 3, front: 'Amazon Redshift と Amazon Athena の違いは？', back: 'Redshift＝ペタバイト級データを高速集計する専用データウェアハウス。Athena＝S3上のデータに直接サーバーレスでSQLを実行するサービス。', hint: 'DWH＝Redshift / S3直接SQL＝Athena' },
  { id: 'F47', domain: 3, front: 'Amazon CloudWatch の役割は？', back: 'AWSリソースやアプリのメトリクス（CPU等）とログを収集・可視化し、閾値超過時にアラーム発報やAuto Scaling起動を行う監視サービス。', hint: 'パフォーマンス監視・メトリクス・アラーム' },
  { id: 'F48', domain: 3, front: 'AWS CloudFormation の役割は？', back: 'JSON/YAMLテンプレートを使ってAWSインフラをコードとして自動構築・複製するIaC（Infrastructure as Code）サービス。', hint: 'テンプレートでインフラ再現＝CloudFormation' },
  { id: 'F49', domain: 3, front: 'Amazon SQS と Amazon SNS の違いは？', back: 'SQS＝メッセージを蓄えて順次処理するキュー（疎結合・プル型）。SNS＝複数の購読者へメール/SMS/Lambda等で一斉配信（Pub/Sub・プッシュ型）。', hint: 'キュー疎結合＝SQS / 一斉通知＝SNS' },
  { id: 'F50', domain: 3, front: 'Amazon Bedrock と Amazon SageMaker の違いは？', back: 'Bedrock＝Claude等の生成AI基盤モデルをサーバーレスAPIで手軽に利用。SageMaker＝機械学習モデルを自前で構築・学習・デプロイする統合基盤。', hint: '生成AI API＝Bedrock / 独自ML開発＝SageMaker' },

  // Domain 4 (10 cards)
  { id: 'F51', domain: 4, front: 'AWS料金の3つの基本要素は？', back: '①コンピューティング ②ストレージ ③アウトバウンド（AWS→外部）データ転送。※インバウンド転送は原則無料！', hint: '外に出ていく転送だけ課金' },
  { id: 'F52', domain: 4, front: 'EC2スポットインスタンスの特徴と向いている用途は？', back: '最大90%OFFの激安オプション。ただしAWSの都合で2分前通知により中断される可能性あり。中断・再開可能なバッチ処理や分析に最適。', hint: '最大90%OFF・2分前中断通知' },
  { id: 'F53', domain: 4, front: 'Compute Savings Plans がリザーブドインスタンスより柔軟な点は？', back: '1年/3年の「時間あたり金額」をコミットすることで、インスタンスファミリーやリージョン変更、さらにFargateやLambdaにも自動で最大66%割引が適用される。', hint: 'EC2だけでなくFargate・Lambdaにも適用可' },
  { id: 'F54', domain: 4, front: 'Amazon EC2 Dedicated Hosts（専有ホスト）を使う理由は？', back: '物理サーバーを1社で丸ごと占有できるため、ソケット/コア単位の既存ライセンス持ち込み（BYOL）や厳格なコンプライアンス要件を満たせる。', hint: '物理サーバー占有・BYOLライセンス' },
  { id: 'F55', domain: 4, front: 'AWS Organizations の一括請求（Consolidated Billing）のメリットは？', back: '①全アカウントの請求書を1つに統合 ②使用量を合算してボリュームディスカウント獲得 ③RIやSavings Plansの割引枠をアカウント間で共有。', hint: '合算でボリューム割引＋RI/SP共有' },
  { id: 'F56', domain: 4, front: 'AWS Pricing Calculator と AWS Cost Explorer の違いは？', back: 'Pricing Calculator＝構築「前」の料金シミュレーション。Cost Explorer＝利用「後」の過去コスト可視化と将来予測。', hint: '導入前＝Calculator / 導入後＝Cost Explorer' },
  { id: 'F57', domain: 4, front: 'AWS Budgets と コスト配分タグの役割は？', back: 'Budgets＝予算上限を設定し超過/超過予測時にアラート通知。コスト配分タグ＝部署やプロジェクト別にコストを分類集計するためのラベル。', hint: 'アラート＝Budgets / 部署別集計＝コスト配分タグ' },
  { id: 'F58', domain: 4, front: 'AWS Trusted Advisor が診断する5つのカテゴリは？', back: '①コスト最適化 ②パフォーマンス ③セキュリティ ④耐障害性 ⑤サービス制限（クォータ）。', hint: 'アカウントの自動健康診断ツール' },
  { id: 'F59', domain: 4, front: '【2026年最新】AWSサポートプランの4体系は？', back: '①Basic Support（無料） ②AWS Business Support+（本番最小推奨・30分応答） ③AWS Enterprise Support（専任TAM・15分応答） ④AWS Unified Operations（専任チーム・5分応答）。', hint: '旧Developer/On-Rampから刷新！' },
  { id: 'F60', domain: 4, front: '専任のTAM（テクニカルアカウントマネージャー）が初めて付くサポートプランは？', back: 'AWS Enterprise Support（月額$5,000〜、クリティカル15分以内応答、プロアクティブガイダンス付き）。', hint: '専任TAM＝Enterprise Support' }
];

// =========================================================================
// 6. PRACTICE QUESTION BANK (70 CLF-C02 Realistic Questions)
// =========================================================================
const QUESTIONS = [
  // --- DOMAIN 1: Cloud Concepts (17 questions) ---
  {
    id: 'Q01', domain: 1, multi: false,
    q: 'あるECサイトは年末セール期間中だけトラフィックが通常の10倍に急増し、セール終了後は元の水準に戻ります。物理サーバーを事前に大量購入せず、需要に合わせて自動的にサーバー台数を増減できるAWSクラウドの特性はどれですか？',
    options: ['弾力性（Elasticity）', '高耐久性（Durability）', 'グローバルリーチ', '規模の経済'],
    answer: [0],
    keyword: '需要に応じた自動増減 ＝ 弾力性（Elasticity）',
    explain: '弾力性（Elasticity）は、負荷の増減に応じてリソースを柔軟かつ自動的にスケールアウト／スケールインできる特性です。これによりキャパシティ予測や過剰投資を防げます。'
  },
  {
    id: 'Q02', domain: 1, multi: false,
    q: '企業がオンプレミス環境からAWSクラウドへ移行することで、多額の初期設備投資（CapEx）をやめ、利用したリソース分だけ支払う運用費（OpEx）へ切り替えられる利点を何と呼びますか？',
    options: ['固定費を変動費に替える', '規模の経済のメリットを受ける', 'データセンター運用への投資をやめる', 'スピードと俊敏性を高める'],
    answer: [0],
    keyword: '初期設備投資(CapEx) → 従量課金(OpEx)',
    explain: 'AWSの6つのメリットの一つ「固定費を変動費に替える（Trade upfront expense for variable expense）」の説明です。サーバー購入の初期投資をなくし従量課金にできます。'
  },
  {
    id: 'Q03', domain: 1, multi: false,
    q: '新しいWebサービスのアイデアを検証するため、数週間かかっていた開発環境の調達を数分で完了させ、うまくいかなければ即座に削除してコストを抑えることができました。これはAWSクラウドのどの利点に該当しますか？',
    options: ['規模の経済のメリット', 'スピードと俊敏性（Agility）の向上', '数分で世界中にデプロイ', 'コンプライアンスの自動準拠'],
    answer: [1],
    keyword: '数分で調達・素早い実験 ＝ 俊敏性（Agility）',
    explain: '必要なITリソースを数分で調達し、実験とイノベーションのサイクルを高速化できる利点が「スピードと俊敏性（Agility）の向上」です。'
  },
  {
    id: 'Q04', domain: 1, multi: false,
    q: 'AWSには世界中の数十万社以上の顧客の利用が集約されるため、AWSがハードウェアを大量調達してインフラ単価を下げ、結果としてユーザーへのサービス値下げにつながります。このクラウドの利点はどれですか？',
    options: ['キャパシティの予測を不要にする', '大規模な「規模の経済」のメリット', 'データセンターの運用管理の不要化', '高可用性'],
    answer: [1],
    keyword: '大量利用による単価低減 ＝ 規模の経済',
    explain: '多くの顧客の利用が合算されることで、単一企業では実現できない低価格・継続的な値下げの恩恵を受けられるのが「規模の経済（Economies of Scale）」です。'
  },
  {
    id: 'Q05', domain: 1, multi: false,
    q: 'AWS Well-Architected Frameworkにおいて、「インフラをコードとして管理し、小さく頻繁で可逆的な変更を行い、障害から学んで手順を継続的に改善する」ことに該当する柱はどれですか？',
    options: ['信頼性', '運用上の優秀性', 'パフォーマンス効率', 'コスト最適化'],
    answer: [1],
    keyword: 'コードとしての運用・小さな頻繁な変更 ＝ 運用上の優秀性',
    explain: '運用上の優秀性（Operational Excellence）は、運用手順のコード化・自動化、小さな可逆的変更、障害からの継続的改善を重視する柱です。'
  },
  {
    id: 'Q06', domain: 1, multi: false,
    q: 'AWS Well-Architected Frameworkにおいて、「システム障害が発生した際に自動で復旧し、複数のアベイラビリティーゾーンに分散させてサービスを継続稼働させる」設計原則はどの柱に該当しますか？',
    options: ['信頼性（Reliability）', 'セキュリティ', '運用上の優秀性', '持続可能性'],
    answer: [0],
    keyword: '障害からの自動復旧・稼働継続 ＝ 信頼性',
    explain: '信頼性（Reliability）の柱は、インフラやサービスの障害から迅速に自動復旧し、需要を満たし続ける能力に焦点を当てます。'
  },
  {
    id: 'Q07', domain: 1, multi: false,
    q: 'AWS Well-Architected Frameworkの「持続可能性（Sustainability）」の柱に沿ったベストプラクティスとして最も適切なものはどれですか？',
    options: ['常に最大サイズのEC2インスタンスを24時間稼働させ続ける', 'ワークロードのエネルギー消費と二酸化炭素排出量を減らすため、マネージドサービスを活用しハードウェア利用率を最大化する', 'すべてのデータを1つのアベイラビリティーゾーンのみに保存する', 'オンプレミスサーバーを自社データセンターに増設する'],
    answer: [1],
    keyword: 'CO2削減・エネルギー効率 ＝ 持続可能性',
    explain: '持続可能性の柱では、不要リソースの削減、マネージド／サーバーレスの活用、適切なインスタンス選定などにより環境負荷とエネルギー消費を最小化します。'
  },
  {
    id: 'Q08', domain: 1, multi: false,
    q: 'AWS Well-Architected Frameworkの「パフォーマンス効率」の柱に含まれる設計原則はどれですか？',
    options: ['すべてのデータをKMSで暗号化する', 'サーバーレスアーキテクチャを活用し、ワークロードに適した最新のコンピューティングリソースを選択する', 'インシデント対応の手順書を整備する', '未使用のEBSボリュームを削除する'],
    answer: [1],
    keyword: '最新技術・サーバーレス・最適リソース選択 ＝ パフォーマンス効率',
    explain: 'パフォーマンス効率は、サーバーレスの採用や目的に応じた最適なリソース選択、グローバル展開などにより処理効率を最大化する柱です。暗号化はセキュリティ、手順書は運用上の優秀性、未使用削除はコスト最適化です。'
  },
  {
    id: 'Q09', domain: 1, multi: false,
    q: 'ある企業はオンプレミスで稼働しているレガシーアプリケーションを、ソースコードや構成を一切変更せずにそのままAmazon EC2へ移行し、最短期間でデータセンターを閉鎖したいと考えています。7Rの移行戦略のうちどれに該当しますか？',
    options: ['Rehost（リホスト）', 'Refactor（リファクタリング）', 'Repurchase（リパーチェス）', 'Retire（リタイア）'],
    answer: [0],
    keyword: '変更なし・そのまま移行（リフト＆シフト） ＝ Rehost',
    explain: 'アプリケーションを変更せずにそのままAWSへ移す戦略は「Rehost（リホスト／リフト＆シフト）」です。最も短期間で移行できます。'
  },
  {
    id: 'Q10', domain: 1, multi: false,
    q: '企業はオンプレミスで自社運用しているCRMソフトウェアの保守をやめ、AWS Marketplaceで提供されているSaaS型のCRM製品へ乗り換えることにしました。7R移行戦略のどれに該当しますか？',
    options: ['Rehost（リホスト）', 'Replatform（リプラットフォーム）', 'Repurchase（リパーチェス）', 'Retain（リテイン）'],
    answer: [2],
    keyword: '別製品・SaaSへの買い替え（ドロップ＆ショップ） ＝ Repurchase',
    explain: '既存ライセンスや自社システムからSaaSなどの別製品へ切り替える戦略を「Repurchase（リパーチェス／ドロップ＆ショップ）」と呼びます。'
  },
  {
    id: 'Q11', domain: 1, multi: false,
    q: 'モノリシック（一枚岩）な既存アプリケーションを、AWS LambdaとAmazon DynamoDBを用いたサーバーレス・マイクロサービスアーキテクチャへ全面的に作り直して移行する7R戦略はどれですか？',
    options: ['Rehost（リホスト）', 'Replatform（リプラットフォーム）', 'Refactor / Re-architect（リファクタリング）', 'Relocate（リロケート）'],
    answer: [2],
    keyword: 'クラウドネイティブへ本格的に再設計 ＝ Refactor',
    explain: 'サーバーレスやマイクロサービスなどクラウドの機能を最大限に活かすためにアプリ自体を再設計・改修するのが「Refactor / Re-architect」です。'
  },
  {
    id: 'Q12', domain: 1, multi: false,
    q: 'AWS Cloud Adoption Framework（AWS CAF）において、従業員のクラウドスキル育成や組織文化の変革、役割の再定義に焦点を当てているパースペクティブはどれですか？',
    options: ['ビジネス（Business）', 'ピープル（People）', 'ガバナンス（Governance）', 'プラットフォーム（Platform）'],
    answer: [1],
    keyword: '人材育成・組織文化変革 ＝ ピープル（People）',
    explain: 'AWS CAFの「ピープル」パースペクティブは、クラウド導入に向けた人材育成・トレーニング・組織構造や文化の変革を支援します。'
  },
  {
    id: 'Q13', domain: 1, multi: false,
    q: 'AWS CAFの6つのパースペクティブのうち、IT投資のリスク管理やコンプライアンス・財務統制を扱い、ビジネス成果を最大化する役割を担うのはどれですか？',
    options: ['ガバナンス（Governance）', 'オペレーション（Operations）', 'プラットフォーム（Platform）', 'セキュリティ（Security）'],
    answer: [0],
    keyword: 'リスク管理・財務統制・ポートフォリオ管理 ＝ ガバナンス',
    explain: 'ガバナンスパースペクティブは、クラウド導入に伴う組織リスクを最小限に抑えながら、IT戦略・財務管理・コンプライアンス統制を行います。'
  },
  {
    id: 'Q14', domain: 1, multi: false,
    q: '規制要件により機密性の高い基幹データベースは自社データセンター（オンプレミス）に残しつつ、フロントエンドのWebアプリケーションはAWS上で稼働させて両者を接続する構成を何と呼びますか？',
    options: ['オールインクラウド', 'ハイブリッドクラウド', 'サーバーレスデプロイ', 'エッジコンピューティング'],
    answer: [1],
    keyword: 'オンプレミスとAWSの併用 ＝ ハイブリッドクラウド',
    explain: 'オンプレミス環境とAWSクラウドを接続して連携運用するデプロイモデルを「ハイブリッドクラウド」と呼びます。'
  },
  {
    id: 'Q15', domain: 1, multi: false,
    q: 'クラウド設計のベストプラクティスである「疎結合（Loosely Coupled）アーキテクチャ」を採用する主なメリットはどれですか？',
    options: ['すべてのコンポーネントを1台の大型EC2に集約できる', 'あるコンポーネントに障害が起きても、他のコンポーネントへの波及を防ぎ独立してスケールできる', 'AWSのサポート料金が無料になる', 'データの暗号化が不要になる'],
    answer: [1],
    keyword: '依存関係を減らし障害の連鎖を防ぐ ＝ 疎結合',
    explain: 'Amazon SQSなどを用いてコンポーネント間を疎結合にすると、単一障害点（SPOF）を排除でき、部分的な障害がシステム全体の停止につながらなくなります。'
  },
  {
    id: 'Q16', domain: 1, multi: true,
    q: '【2つ選べ】オンプレミス環境と比較した際のAWSクラウドの経済的メリット（クラウドエコノミクス）として正しいものを2つ選んでください。',
    options: [
      '物理データセンターの電力・冷却・保守にかかる運用コストを削減できる',
      'すべてのAWSサービスを無期限・完全無料で利用できる',
      '過剰なハードウェアの事前購入（オーバープロビジョニング）を回避できる',
      'クラウド移行後は顧客側でセキュリティ管理をする必要が完全になくなる',
      'インターネット回線の契約が不要になる'
    ],
    answer: [0, 2],
    keyword: '物理運用コスト削減 ＋ 過剰投資の回避',
    explain: '物理データセンター維持費の削減と、需要に応じた伸縮による過剰プロビジョニング回避がクラウドの大きな経済的メリットです。セキュリティは責任共有モデルにより顧客にも責任が残ります。'
  },
  {
    id: 'Q17', domain: 1, multi: true,
    q: '【2つ選べ】AWS Well-Architected Frameworkの「6つの柱」に含まれるものを2つ選んでください。',
    options: ['持続可能性（Sustainability）', '仮想化（Virtualization）', '運用上の優秀性（Operational Excellence）', 'ネットワーク最適化（Network Optimization）', 'ベンダーロックイン（Vendor Lock-in）'],
    answer: [0, 2],
    keyword: '6つの柱：運用・セキュリティ・信頼性・性能・コスト・持続可能性',
    explain: '6つの柱は「運用上の優秀性」「セキュリティ」「信頼性」「パフォーマンス効率」「コスト最適化」「持続可能性」です。'
  },

  // --- DOMAIN 2: Security and Compliance (21 questions) ---
  {
    id: 'Q18', domain: 2, multi: false,
    q: 'AWS責任共有モデルにおいて、AWSの責任（クラウド「の」セキュリティ）に該当するものはどれですか？',
    options: ['Amazon S3バケットに保存するファイルの暗号化設定', 'Amazon EC2インスタンスのゲストOSへのセキュリティパッチ適用', 'AWSデータセンターの物理的なセキュリティとハードウェアのメンテナンス', 'IAMユーザーに対する最小権限ポリシーの作成'],
    answer: [2],
    keyword: '物理データセンター・ハードウェア ＝ AWSの責任',
    explain: '物理施設・ハードウェア・仮想化基盤の管理はAWSの責任です。S3暗号化、EC2ゲストOSパッチ、IAM設定は顧客の責任です。'
  },
  {
    id: 'Q19', domain: 2, multi: false,
    q: 'AWS責任共有モデルにおいて、顧客の責任（クラウド「内」のセキュリティ）に該当するものはどれですか？',
    options: ['物理サーバーの故障ディスクの安全な廃棄', 'アベイラビリティーゾーン間の光ファイバーネットワーク管理', 'Amazon EC2のセキュリティグループ設定および顧客データの管理', 'ハイパーバイザー層の脆弱性パッチ適用'],
    answer: [2],
    keyword: 'セキュリティグループ・顧客データ ＝ 顧客の責任',
    explain: 'ネットワークのファイアウォール設定（セキュリティグループ/NACL）や顧客データ保護は顧客の責任です。物理ディスク廃棄・AZ間ネットワーク・ハイパーバイザー管理はAWSの責任です。'
  },
  {
    id: 'Q20', domain: 2, multi: false,
    q: 'AWS責任共有モデルで、AWSと顧客の両方がそれぞれの担当領域で実施する「共有管理（Shared Controls）」の例はどれですか？',
    options: ['物理データセンターの警備', 'パッチ管理および構成管理（インフラ基盤はAWS、ゲストOS/アプリは顧客）', 'ルートユーザーのMFA有効化', '顧客データの機密区分分類'],
    answer: [1],
    keyword: '基盤はAWS・ゲストOSは顧客 ＝ 共有管理（パッチ管理・構成管理・教育）',
    explain: 'パッチ管理、構成管理、従業員の意識向上・トレーニングは、AWSと顧客がそれぞれ自らの領域で担う「共有管理（Shared Controls）」に分類されます。'
  },
  {
    id: 'Q21', domain: 2, multi: false,
    q: 'Amazon RDSを利用する場合、Amazon EC2上に自前でデータベースを構築する場合と比べて責任共有モデルはどのように変化しますか？',
    options: ['顧客データの保護もすべてAWSの責任になる', '基盤OSおよびDBエンジンへのパッチ適用がAWSの責任に移る', 'セキュリティグループや暗号化設定もすべてAWSの責任になる', '責任範囲はEC2とまったく変わらない'],
    answer: [1],
    keyword: 'RDS（マネージドDB）＝ OS・DBパッチはAWSの責任',
    explain: 'RDSはマネージドサービスのため、OSやDBエンジンのパッチ適用・バックアップ基盤はAWSの責任になります。ただしデータそのものの管理やアクセス制御・暗号化設定は顧客の責任です。'
  },
  {
    id: 'Q22', domain: 2, multi: false,
    q: 'AWSアカウントを新規作成した際、AWSルートユーザーを保護するためのセキュリティベストプラクティスとして正しいものはどれですか？',
    options: ['ルートユーザーのアクセスキーを作成して開発チームに共有する', 'ルートユーザーにMFA（多要素認証）を有効化し、日常の運用作業には使用しない', 'ルートユーザーを管理者用IAMグループに追加する', 'ルートユーザーのパスワードを空欄にする'],
    answer: [1],
    keyword: 'ルートユーザー ＝ MFA必須・アクセスキー不要・日常利用しない',
    explain: 'ルートユーザーは全権限を持つため、必ずMFAを設定し、アクセスキーは作らず、日常業務はIAMユーザーやIAM Identity Centerを使用します。'
  },
  {
    id: 'Q23', domain: 2, multi: false,
    q: 'Amazon EC2インスタンス上で動作するアプリケーションからAmazon DynamoDBテーブルへデータを書き込みたいと考えています。認証情報をコードやサーバー内に保存せずに安全にアクセス権限を付与する方法はどれですか？',
    options: ['IAMユーザーのアクセスキーを環境変数にハードコーディングする', 'DynamoDBへの書き込み権限を持つIAMロールを作成し、EC2インスタンスにアタッチする', 'ルートユーザーの認証情報を使用する', 'DynamoDBテーブルをインターネットへパブリック公開する'],
    answer: [1],
    keyword: 'EC2に一時的な権限を安全に渡す ＝ IAMロール',
    explain: 'EC2などのAWSサービスに権限を与える際は、長期的なアクセスキーを置かず「IAMロール」を割り当てて一時認証情報（STS）を使うのがベストプラクティスです。'
  },
  {
    id: 'Q24', domain: 2, multi: false,
    q: 'AWS IAMにおいて、「業務の遂行に必要な操作だけを許可し、不要な権限は付与しない」というセキュリティの基本原則を何と呼びますか？',
    options: ['ゼロトラスト転送', '最小権限の原則（Principle of Least Privilege）', '多層防御', '単一責任の原則'],
    answer: [1],
    keyword: '必要最小限の権限だけ付与 ＝ 最小権限の原則',
    explain: '最小権限の原則（Principle of Least Privilege）は、権限の過剰付与による被害を最小化するためのIAM設計の基本です。'
  },
  {
    id: 'Q25', domain: 2, multi: false,
    q: '社内の開発者が複数のAWSアカウントや業務SaaSアプリケーションへ、1組の認証情報でシングルサインオン（SSO）できるように一元管理するAWSサービスはどれですか？',
    options: ['Amazon Cognito', 'AWS IAM Identity Center', 'AWS Secrets Manager', 'AWS Artifact'],
    answer: [1],
    keyword: '社員の複数AWSアカウントSSO ＝ AWS IAM Identity Center',
    explain: 'AWS IAM Identity Center（旧AWS SSO）は、従業員が複数AWSアカウントやビジネスアプリに一元ログインするためのサービスです。なお一般消費者向けWeb/モバイルアプリの会員認証はAmazon Cognitoです。'
  },
  {
    id: 'Q26', domain: 2, multi: false,
    q: '一般消費者向けのスマートフォンアプリを開発しています。ユーザーの会員登録、メール認証、およびGoogleやAppleアカウントを使ったSNSログイン機能を簡単に組み込みたい場合、どのAWSサービスが最適ですか？',
    options: ['AWS IAM', 'Amazon Cognito', 'AWS Directory Service', 'AWS Organizations'],
    answer: [1],
    keyword: 'B2Cアプリの会員登録・SNSログイン ＝ Amazon Cognito',
    explain: 'Amazon CognitoはWeb・モバイルアプリの一般ユーザー向け認証・認可・ユーザー管理をフルマネージドで提供します。'
  },
  {
    id: 'Q27', domain: 2, multi: false,
    q: 'Webアプリケーションに対するSQLインジェクションやクロスサイトスクリプティング（XSS）といったHTTP/HTTPSレベルの攻撃を、ルールベースで検査・遮断するAWSサービスはどれですか？',
    options: ['AWS Shield Standard', 'AWS WAF', 'Amazon Inspector', 'AWS KMS'],
    answer: [1],
    keyword: 'SQLインジェクション・XSS防御 ＝ AWS WAF',
    explain: 'AWS WAF（Web Application Firewall）はCloudFrontやALB、API Gatewayの前段でHTTP/HTTPSリクエストを検査し、SQLインジェクションやXSS等を防御します。'
  },
  {
    id: 'Q28', domain: 2, multi: false,
    q: 'すべてのAWSアカウントに追加料金なしで自動的に有効化され、一般的なネットワーク層・トランスポート層のDDoS攻撃から保護してくれるサービスはどれですか？',
    options: ['AWS Shield Standard', 'AWS Shield Advanced', 'AWS WAF', 'Amazon GuardDuty'],
    answer: [0],
    keyword: '全顧客無料・自動有効のDDoS保護 ＝ AWS Shield Standard',
    explain: 'AWS Shield Standardは全AWS顧客に無料で自動適用されるDDoS防御です。より高度な防御や24/7専門チーム(SRT)・コスト保護が必要な場合はShield Advancedを利用します。'
  },
  {
    id: 'Q29', domain: 2, multi: false,
    q: 'AWSアカウント内のCloudTrailイベント、VPCフローログ、DNSログを機械学習で継続的に分析し、アカウント乗っ取りや仮想通貨マイニングなどの不審な脅威を自動検知するサービスはどれですか？',
    options: ['Amazon Inspector', 'Amazon GuardDuty', 'Amazon Macie', 'AWS Artifact'],
    answer: [1],
    keyword: '機械学習による異常・脅威の継続検知 ＝ Amazon GuardDuty',
    explain: 'Amazon GuardDutyは各種ログをAIで監視し、不正アクセスやマルウェア通信、仮想通貨マイニングなどの脅威をリアルタイムに検知します。'
  },
  {
    id: 'Q30', domain: 2, multi: false,
    q: 'Amazon EC2インスタンスやAmazon ECRのコンテナイメージ、AWS Lambda関数に対して、既知のソフトウェア脆弱性（CVE）や意図しないネットワーク露出を継続的に自動スキャンするサービスはどれですか？',
    options: ['Amazon GuardDuty', 'Amazon Inspector', 'Amazon Macie', 'AWS CloudTrail'],
    answer: [1],
    keyword: 'ソフトウェア脆弱性(CVE)スキャン ＝ Amazon Inspector',
    explain: 'Amazon InspectorはEC2、ECRコンテナイメージ、Lambdaの脆弱性管理を自動化するサービスです。'
  },
  {
    id: 'Q31', domain: 2, multi: false,
    q: 'コンプライアンス監査に備え、Amazon S3バケット内に保存された顧客のクレジットカード番号や住所などの個人情報（PII）を機械学習で自動検出しアラートを出したい場合、どのサービスを使用しますか？',
    options: ['Amazon Macie', 'Amazon Inspector', 'AWS KMS', 'AWS Config'],
    answer: [0],
    keyword: 'S3内の個人情報(PII)・機密データ検出 ＝ Amazon Macie',
    explain: 'Amazon MacieはS3内の機密データ（個人情報・認証情報等）を機械学習で自動検出・保護するデータセキュリティサービスです。'
  },
  {
    id: 'Q32', domain: 2, multi: false,
    q: 'Amazon GuardDuty、Amazon Inspector、Amazon Macieなど複数のセキュリティサービスが出した検出結果を一元的に集約し、CISベンチマークなどのセキュリティ基準への準拠度をダッシュボードで確認できるサービスはどれですか？',
    options: ['AWS Security Hub', 'AWS Artifact', 'AWS Trusted Advisor', 'Amazon CloudWatch'],
    answer: [0],
    keyword: 'セキュリティアラートの一元集約 ＝ AWS Security Hub',
    explain: 'AWS Security Hubは複数のAWSセキュリティサービスやパートナー製品の検出結果を統合し、優先度付けと準拠チェックを一元管理します。'
  },
  {
    id: 'Q33', domain: 2, multi: false,
    q: 'ある日、本番環境のAmazon S3バケットが意図せず削除されました。「誰が・いつ・どのIPアドレスから・どのAPIを実行して削除したのか」を調査するために確認すべきAWSサービスはどれですか？',
    options: ['Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'Amazon GuardDuty'],
    answer: [1],
    keyword: '誰がいつどのAPI操作をしたか ＝ AWS CloudTrail',
    explain: 'AWS CloudTrailはAWSアカウント内のすべてのAPI呼び出し履歴（監査ログ）を記録します。リソース削除や権限変更の操作者特定に必須です。'
  },
  {
    id: 'Q34', domain: 2, multi: false,
    q: 'AWSリソースの設定変更履歴を継続的に記録し、「暗号化されていないEBSボリューム」や「パブリック公開のS3バケット」など社内セキュリティルール違反を自動検知するサービスはどれですか？',
    options: ['AWS CloudTrail', 'AWS Config', 'AWS Artifact', 'AWS Systems Manager'],
    answer: [1],
    keyword: '設定変更履歴とルール準拠チェック ＝ AWS Config',
    explain: 'AWS Configはリソース構成のタイムライン記録と、定義したルールへの準拠状況を継続的に評価するサービスです。'
  },
  {
    id: 'Q35', domain: 2, multi: false,
    q: '自社の外部監査対応のため、AWSが取得しているISO 27001やSOC 2などの第三者コンプライアンス報告書をオンデマンドでダウンロードしたい場合、どのAWSサービスを使いますか？',
    options: ['AWS Artifact', 'AWS Security Hub', 'AWS Support Center', 'AWS Config'],
    answer: [0],
    keyword: '第三者監査レポート・契約書DL ＝ AWS Artifact',
    explain: 'AWS ArtifactはAWSのコンプライアンス関連レポート（SOC/ISO/PCI等）や契約書をセルフサービスで無料取得できるポータルです。'
  },
  {
    id: 'Q36', domain: 2, multi: false,
    q: 'Amazon RDSのデータベースパスワードをアプリケーションコードから排除し、安全に暗号化保管したうえで30日ごとに自動でパスワードをローテーション（更新）できるサービスはどれですか？',
    options: ['AWS KMS', 'AWS Secrets Manager', 'AWS Certificate Manager', 'AWS IAM'],
    answer: [1],
    keyword: 'パスワードの安全保管＋自動ローテーション ＝ AWS Secrets Manager',
    explain: 'AWS Secrets ManagerはDB認証情報やAPIキーを安全に保管し、ネイティブな自動ローテーション機能を提供します。暗号化キー自体の管理はKMS、SSL証明書はACMです。'
  },
  {
    id: 'Q37', domain: 2, multi: true,
    q: '【2つ選べ】Amazon S3に保存するデータと通信経路の両方を暗号化する際に活用するAWSサービスの組み合わせとして正しいものを2つ選んでください。',
    options: [
      'AWS KMS（保管時データの暗号化キー管理）',
      'AWS Certificate Manager（転送中データのSSL/TLS証明書管理）',
      'AWS Auto Scaling',
      'AWS Pricing Calculator',
      'AWS Snowball'
    ],
    answer: [0, 1],
    keyword: '保管時暗号化＝KMS / 転送中暗号化(HTTPS)＝ACM',
    explain: '保管データの暗号化キー管理にはAWS KMS、HTTPSによる転送中データの暗号化用SSL/TLS証明書発行・更新にはAWS Certificate Manager（ACM）を使用します。'
  },
  {
    id: 'Q38', domain: 2, multi: true,
    q: '【2つ選べ】AWS Organizationsのサービスコントロールポリシー（SCP）およびAWS IAMの特徴として正しいものを2つ選んでください。',
    options: [
      'SCPを使うと、組織内の複数AWSアカウント全体に対して利用可能な最大権限のガードレールを設定できる',
      'IAMポリシーにおいて「明示的な拒否（Explicit Deny）」は「許可（Allow）」よりも常に優先される',
      '新しく作成したIAMユーザーにはデフォルトですべての管理者権限が付与される',
      'SCPだけでIAMユーザーへ直接権限を付与できる',
      'IAMは特定の1リージョンごとに独立してユーザーを作成する必要がある'
    ],
    answer: [0, 1],
    keyword: 'SCP＝組織の最大権限ガードレール / 明示的拒否が最優先',
    explain: 'SCPはアカウント全体の最大権限境界（ガードレール）を定め、IAMでは明示的拒否が常に最優先されます。なお新規IAMユーザーは権限ゼロで開始し、IAMはグローバルサービスです。'
  },
  // --- DOMAIN 3: Cloud Technology and Services (23 questions) ---
  {
    id: 'Q39', domain: 3, multi: false,
    q: 'AWSグローバルインフラストラクチャにおいて、1つのデータセンターが停電や自然災害で停止してもアプリケーションが稼働し続ける「高可用性」を実現するための最も基本的な設計はどれですか？',
    options: ['1つのアベイラビリティーゾーン内に大型EC2を1台配置する', '1つのリージョン内の複数のアベイラビリティーゾーン（マルチAZ）にリソースを分散配置する', 'すべてのデータを1つのエッジロケーションにのみ保存する', 'オンプレミスのバックアップテープを手動で運ぶ'],
    answer: [1],
    keyword: '高可用性・耐障害性の基本 ＝ 複数AZ（マルチAZ）分散配置',
    explain: 'アベイラビリティーゾーン（AZ）は電源・冷却・物理距離が分離された独立データセンター群のため、複数AZへ分散配置することで単一拠点障害に耐えられる高可用性を実現します。'
  },
  {
    id: 'Q40', domain: 3, multi: false,
    q: '日本の法規制により「すべての顧客データを日本国内のサーバーに保管しなければならない」という要件があります。AWSで新しいシステムを構築する際、最初に選定すべき要素はどれですか？',
    options: ['エッジロケーション', 'AWSリージョン（例：東京リージョン・大阪リージョン）', 'AWS Direct Connect ロケーション', 'Amazon CloudFront ディストリビューション'],
    answer: [1],
    keyword: 'データ主権・法規制 ＝ AWSリージョン選定',
    explain: 'AWSリージョン選定の4大基準は「法規制/コンプライアンス」「ユーザーとの距離（遅延）」「対応サービス」「料金」です。データは顧客が指定しない限りリージョン外へ移動しません。'
  },
  {
    id: 'Q41', domain: 3, multi: false,
    q: '世界中のユーザーにWebサイトの画像や動画を低レイテンシー（低遅延）で配信するため、ユーザーに近い拠点にコンテンツをキャッシュするAWSサービスはどれですか？',
    options: ['Amazon Route 53', 'Amazon CloudFront', 'AWS Direct Connect', 'Amazon VPC'],
    answer: [1],
    keyword: 'エッジロケーションにキャッシュして高速配信 ＝ Amazon CloudFront',
    explain: 'Amazon CloudFrontは世界中のエッジロケーションを活用して静的・動的コンテンツを高速配信するCDNサービスです。'
  },
  {
    id: 'Q42', domain: 3, multi: false,
    q: 'Amazon VPCにおいて、EC2インスタンス単位で適用され「許可ルールのみ」を設定でき、リクエストに対する戻りトラフィックを自動で許可する（ステートフル）ファイアウォール機能はどれですか？',
    options: ['ネットワークACL（NACL）', 'セキュリティグループ', 'ルートテーブル', 'NATゲートウェイ'],
    answer: [1],
    keyword: 'インスタンス単位・ステートフル・許可のみ ＝ セキュリティグループ',
    explain: 'セキュリティグループはインスタンス単位・ステートフル・許可ルールのみ。サブネット単位・ステートレス・許可/拒否の両方に対応するのはネットワークACL（NACL）です。'
  },
  {
    id: 'Q43', domain: 3, multi: false,
    q: '自社データセンターとAWSの間で、パブリックインターネットを一切経由せずに高速・低遅延かつ帯域が安定した専用ネットワーク接続を確立したい場合、どのAWSサービスを使用しますか？',
    options: ['AWS Site-to-Site VPN', 'AWS Direct Connect', 'Amazon Route 53', 'AWS Transit Gateway'],
    answer: [1],
    keyword: 'インターネット非経由の物理専用線 ＝ AWS Direct Connect',
    explain: 'AWS Direct ConnectはオンプレミスとAWSを物理専用線で結ぶサービスです。インターネット経由の暗号化接続であるSite-to-Site VPNより安定・高速です。'
  },
  {
    id: 'Q44', domain: 3, multi: false,
    q: 'ドメイン名（example.com）をAWS上のWebサーバーのIPアドレスへ変換し、さらにヘルスチェックで障害時に別リージョンへ自動切り替えできる高可用性DNSサービスはどれですか？',
    options: ['Amazon CloudFront', 'Amazon Route 53', 'AWS Global Accelerator', 'Amazon API Gateway'],
    answer: [1],
    keyword: 'DNS・ドメイン管理・ルーティング ＝ Amazon Route 53',
    explain: 'Amazon Route 53は高可用性・スケーラブルなクラウドDNSおよびドメイン登録サービスです。'
  },
  {
    id: 'Q45', domain: 3, multi: false,
    q: '自社データセンターの敷地内にAWSが設計・管理する物理サーバーラックを設置し、超低遅延処理やデータ現地保管の要件を満たしながらAWSと同じAPIやサービスを使えるハイブリッドサービスはどれですか？',
    options: ['AWS Local Zones', 'AWS Outposts', 'AWS Wavelength', 'AWS Snowball'],
    answer: [1],
    keyword: '自社データセンターにAWS物理ラックを設置 ＝ AWS Outposts',
    explain: 'AWS OutpostsはAWSの物理インフラを顧客のオンプレミス施設に設置し、一貫したハイブリッド体験を提供するサービスです。'
  },
  {
    id: 'Q46', domain: 3, multi: false,
    q: 'サーバーの構築やOS管理を一切行わず、Amazon S3へ画像がアップロードされたイベントをきっかけにサムネイル作成コードを実行し、コード実行時間（ミリ秒単位）だけ課金されるサービスはどれですか？',
    options: ['Amazon EC2', 'AWS Lambda', 'AWS Elastic Beanstalk', 'Amazon Lightsail'],
    answer: [1],
    keyword: 'サーバーレス・イベント駆動・実行時間課金 ＝ AWS Lambda',
    explain: 'AWS Lambdaはサーバー管理不要でイベント駆動のコードを実行するサーバーレスコンピューティングサービスです。'
  },
  {
    id: 'Q47', domain: 3, multi: false,
    q: '開発チームはDockerコンテナをAmazon ECSで運用していますが、裏側のEC2インスタンスのOSパッチ管理やスケーリング運用を完全になくしたいと考えています。ECSと組み合わせるべきサービスはどれですか？',
    options: ['AWS Fargate', 'Amazon EKS', 'AWS Batch', 'AWS Systems Manager'],
    answer: [0],
    keyword: 'コンテナのサーバーレス実行基盤 ＝ AWS Fargate',
    explain: 'AWS FargateはECSやEKSと組み合わせて使用するサーバーレスコンテナ実行エンジンで、基盤EC2の管理を不要にします。'
  },
  {
    id: 'Q48', domain: 3, multi: false,
    q: 'Webアプリケーションのソースコードをアップロードするだけで、EC2、ロードバランサー、Auto Scaling、稼働監視までを自動的に構築・管理してくれるPaaSサービス（追加料金無料）はどれですか？',
    options: ['AWS CloudFormation', 'AWS Elastic Beanstalk', 'Amazon Lightsail', 'AWS CodeDeploy'],
    answer: [1],
    keyword: 'コードアップロードでWeb環境自動構築(PaaS) ＝ Elastic Beanstalk',
    explain: 'AWS Elastic Beanstalkはアプリコードを置くだけでWeb環境の構築・デプロイ・負荷分散・スケーリングを自動化するPaaSサービスです。'
  },
  {
    id: 'Q49', domain: 3, multi: false,
    q: 'Webサーバー群へのアクセス増加に合わせてEC2インスタンスを自動追加・削減し、さらにハードウェア障害で応答しなくなったインスタンスを自動入れ替えして台数を維持するサービスはどれですか？',
    options: ['Elastic Load Balancing (ELB)', 'Amazon EC2 Auto Scaling', 'AWS CloudFormation', 'Amazon Route 53'],
    answer: [1],
    keyword: 'EC2台数の自動増減＋異常機の自動置換 ＝ Amazon EC2 Auto Scaling',
    explain: 'Amazon EC2 Auto Scalingは需要に応じたスケーリングだけでなく、ヘルスチェックで異常インスタンスを検知して自動置換する機能も持ちます。'
  },
  {
    id: 'Q50', domain: 3, multi: false,
    q: 'Amazon S3に大量のデータを保存していますが、いつどのファイルにアクセスがあるか予測できず頻度も頻繁に変化します。運用負荷をかけずに自動的にストレージコストを最適化できるS3ストレージクラスはどれですか？',
    options: ['S3 Standard', 'S3 Intelligent-Tiering', 'S3 Glacier Deep Archive', 'S3 One Zone-IA'],
    answer: [1],
    keyword: 'アクセスパターン不明・変化 → 自動最適化 ＝ S3 Intelligent-Tiering',
    explain: 'S3 Intelligent-Tieringはオブジェクトごとのアクセス頻度を自動監視し、最適な料金階層へ自動移動してコストを最適化します。'
  },
  {
    id: 'Q51', domain: 3, multi: false,
    q: '法律により7年間の保管が義務付けられている監査ログをAmazon S3に保存します。取り出す可能性は年1回未満で、取得に12時間かかっても問題ない場合、最もコストが低いストレージクラスはどれですか？',
    options: ['S3 Standard-IA', 'S3 Glacier Instant Retrieval', 'S3 Glacier Flexible Retrieval', 'S3 Glacier Deep Archive'],
    answer: [3],
    keyword: '最安値・長期法定保存・12時間取得 ＝ S3 Glacier Deep Archive',
    explain: 'S3 Glacier Deep ArchiveはAmazon S3の中で最も低コストな長期アーカイブ用ストレージクラスです（標準取得12時間）。'
  },
  {
    id: 'Q52', domain: 3, multi: false,
    q: '複数のアベイラビリティーゾーンにまたがる数十台のLinux EC2インスタンスから、同じ共有ファイルシステムを同時にマウントして読み書きしたい場合、最適なAWSストレージサービスはどれですか？',
    options: ['Amazon EBS', 'Amazon EFS', 'Amazon S3', 'AWS Storage Gateway'],
    answer: [1],
    keyword: '複数Linux EC2から同時共有(NFS) ＝ Amazon EFS',
    explain: 'Amazon EFS（Elastic File System）は複数AZ・複数Linux EC2から同時にNFSマウントできるフルマネージド共有ファイルストレージです。EBSは原則1台のEC2（同一AZ）にアタッチするブロックストレージです。'
  },
  {
    id: 'Q53', domain: 3, multi: false,
    q: 'インターネット回線が細い拠点に保管された80TBの映像データを、ネットワーク帯域を圧迫せずに安全かつ迅速にAmazon S3へ移行したい場合、どのAWSサービスが最適ですか？',
    options: ['AWS Direct Connect', 'AWS Snowball Edge（AWS Snow Family）', 'AWS DataSync', 'Amazon CloudFront'],
    answer: [1],
    keyword: '大容量データの物理デバイス郵送移行 ＝ AWS Snow Family',
    explain: '回線が細く大量データ（数十TB〜PB）をオンライン転送すると数週間かかる場合、暗号化対応の専用物理デバイスを郵送するAWS Snow Family（Snowball Edge等）が最適です。'
  },
  {
    id: 'Q54', domain: 3, multi: false,
    q: 'MySQLおよびPostgreSQLと完全互換でありながら標準の最大5倍のパフォーマンスを発揮し、3つのAZに6つのデータコピーを自動複製するAWS独自のフルマネージド・リレーショナルデータベースはどれですか？',
    options: ['Amazon DynamoDB', 'Amazon Aurora', 'Amazon Redshift', 'Amazon ElastiCache'],
    answer: [1],
    keyword: 'MySQL/PostgreSQL互換・超高速・3AZ 6コピー ＝ Amazon Aurora',
    explain: 'Amazon Auroraはクラウド向けに再設計されたAWS独自のリレーショナルDBで、高パフォーマンスと極めて高い耐障害性・自動拡張ストレージを備えます。'
  },
  {
    id: 'Q55', domain: 3, multi: false,
    q: 'モバイルゲームのプレイヤーセッションやスコア情報を保存するため、アクセスが急増しても常に1桁ミリ秒の超低遅延で応答し、サーバー管理不要で自動スケールするNoSQLデータベースはどれですか？',
    options: ['Amazon RDS', 'Amazon DynamoDB', 'Amazon Redshift', 'Amazon Neptune'],
    answer: [1],
    keyword: '1桁ミリ秒・サーバーレス・キーバリューNoSQL ＝ Amazon DynamoDB',
    explain: 'Amazon DynamoDBは規模を問わず1桁ミリ秒のパフォーマンスを提供するフルマネージド・サーバーレスのNoSQL（キーバリュー）データベースです。'
  },
  {
    id: 'Q56', domain: 3, multi: false,
    q: '過去10年分のペタバイト級の売上履歴データを集約し、複雑なSQL集計クエリを高速に実行して経営分析（OLAP）を行うのに最適なAWSサービスはどれですか？',
    options: ['Amazon DynamoDB', 'Amazon Redshift', 'Amazon ElastiCache', 'Amazon DocumentDB'],
    answer: [1],
    keyword: 'ペタバイト級データウェアハウス(DWH)・OLAP分析 ＝ Amazon Redshift',
    explain: 'Amazon Redshiftはビジネスインテリジェンス（BI）や大規模履歴分析に特化したフルマネージド・データウェアハウスです。'
  },
  {
    id: 'Q57', domain: 3, multi: false,
    q: 'EC2インスタンスのCPU使用率やディスクI/Oなどのパフォーマンスメトリクスをリアルタイムに収集・グラフ化し、CPU使用率が80%を超えたら自動アラームを発報するサービスはどれですか？',
    options: ['AWS CloudTrail', 'Amazon CloudWatch', 'AWS Config', 'AWS Trusted Advisor'],
    answer: [1],
    keyword: 'CPU等のメトリクス監視・ログ・アラーム ＝ Amazon CloudWatch',
    explain: 'パフォーマンス監視やログ収集・アラーム発報はAmazon CloudWatchの役割です。API操作の監査ログはCloudTrail、設定履歴はAWS Configです。'
  },
  {
    id: 'Q58', domain: 3, multi: false,
    q: '開発環境・検証環境・本番環境のVPC、サブネット、EC2、RDS構成をJSON/YAMLテンプレートファイルに記述し、ヒューマンエラーなしで同一インフラを何度でも自動構築（IaC）できるサービスはどれですか？',
    options: ['AWS CloudFormation', 'AWS Elastic Beanstalk', 'AWS Systems Manager', 'AWS Service Catalog'],
    answer: [0],
    keyword: 'JSON/YAMLテンプレートによるIaC自動構築 ＝ AWS CloudFormation',
    explain: 'AWS CloudFormationはインフラ構成をコード（テンプレート）で定義し、再現性高く自動プロビジョニングするIaCサービスです。'
  },
  {
    id: 'Q59', domain: 3, multi: false,
    q: 'ECサイトの注文受付サービスと在庫引き当てサービスの間にメッセージキューを挟み、両者を疎結合（Decoupling）にすることで、注文急増時にも取りこぼさず順次処理できるAWSサービスはどれですか？',
    options: ['Amazon SNS', 'Amazon SQS', 'Amazon SES', 'Amazon MQ'],
    answer: [1],
    keyword: 'メッセージキュー・疎結合・スパイク吸収 ＝ Amazon SQS',
    explain: 'Amazon SQS（Simple Queue Service）はフルマネージドなメッセージキューで、マイクロサービス間を疎結合にし負荷スパイクを吸収します。なお一斉通知（Pub/Sub）はAmazon SNSです。'
  },
  {
    id: 'Q60', domain: 3, multi: true,
    q: '【2つ選べ】インフラを自前で構築せずにAI・生成AI機能をアプリケーションへ素早く組み込むためのAWSサービスと用途の組み合わせとして正しいものを2つ選んでください。',
    options: [
      'Amazon Bedrock：基盤モデル（FM）をAPI経由で利用して生成AIアプリを構築する',
      'Amazon Transcribe：音声データ（コールセンター録音等）を自動でテキストへ文字起こしする',
      'Amazon Polly：画像に写っている人物や物体を認識してタグ付けする',
      'Amazon Rekognition：テキストを他言語へリアルタイム翻訳する',
      'Amazon Athena：音声ファイルから感情分析を直接行う'
    ],
    answer: [0, 1],
    keyword: '生成AI基盤＝Bedrock / 音声→文字＝Transcribe（Pollyは文字→音声、Rekognitionは画像認識）',
    explain: 'Bedrockは生成AI基盤モデルAPI、Transcribeは音声→文字起こしです。Pollyは文字→音声読み上げ、Rekognitionは画像/動画認識、Translateが翻訳、AthenaはS3のSQL分析です。'
  },
  {
    id: 'Q61', domain: 3, multi: true,
    q: '【2つ選べ】Amazon RDSの可用性・読み取り性能を強化する機能の説明として正しいものを2つ選んでください。',
    options: [
      'マルチAZ配置を有効にすると、別AZのスタンバイDBへ同期レプリケーションされ、障害時に自動フェイルオーバーする',
      'リードレプリカを作成すると、読み取り専用クエリを分散してプライマリDBの負荷を軽減できる',
      'マルチAZのスタンバイインスタンスは、通常時から読み取りクエリの負荷分散に利用できる',
      'Amazon RDSはNoSQLのキーバリュー型データベース専用である',
      'Amazon RDSではOSのセキュリティパッチを顧客がSSHログインして手動適用する必要がある'
    ],
    answer: [0, 1],
    keyword: '高可用性＝マルチAZ / 読取性能向上＝リードレプリカ',
    explain: 'マルチAZは高可用性（自動フェイルオーバー）目的でスタンバイは通常アクセス不可、リードレプリカは読み取り性能向上目的です。またRDSはRDBでありOSパッチはAWS責任です。'
  },

  // --- DOMAIN 4: Billing, Pricing, and Support (9 questions) ---
  {
    id: 'Q62', domain: 4, multi: false,
    q: 'ある企業は今後3年間にわたり安定して稼働するWebアプリケーション用にEC2を利用します。途中でインスタンスファミリーの変更や、将来的にAWS Fargate・AWS Lambdaへの移行も検討しているため、高い割引率と柔軟性を両立したい場合に最適な料金モデルはどれですか？',
    options: ['オンデマンドインスタンス', 'Compute Savings Plans', 'スポットインスタンス', 'Dedicated Hosts'],
    answer: [1],
    keyword: '1年/3年コミット＋EC2/Fargate/Lambdaへ柔軟割引 ＝ Compute Savings Plans',
    explain: 'Compute Savings Plansは時間あたりの利用金額を1年または3年コミットすることで、インスタンスファミリー・リージョン変更だけでなくFargateやLambdaにも自動で最大66%割引が適用されます。'
  },
  {
    id: 'Q63', domain: 4, multi: false,
    q: '夜間に実行される大規模な画像変換バッチ処理があり、途中で処理が中断されても自動で最初からやり直せる設計になっています。Amazon EC2のコストを最大90%削減できる最も安価な購入オプションはどれですか？',
    options: ['オンデマンドインスタンス', 'リザーブドインスタンス', 'スポットインスタンス', 'Dedicated Instances'],
    answer: [2],
    keyword: '中断OKのバッチ処理・最大90%OFF最安値 ＝ スポットインスタンス',
    explain: 'スポットインスタンスはAWSの未使用キャパシティを最大90%割引で利用できます（2分前通知で中断の可能性あり）。ステートレス・再開可能な処理に最適です。'
  },
  {
    id: 'Q64', domain: 4, multi: false,
    q: '既存のソフトウェアライセンス契約（BYOL）で「物理サーバーのソケット数・コア数単位」での管理が義務付けられており、他社と物理サーバーを共有できないコンプライアンス要件があります。選択すべきEC2購入オプションはどれですか？',
    options: ['スポットインスタンス', 'Savings Plans', 'Dedicated Hosts（専有ホスト）', 'オンデマンドキャパシティ予約'],
    answer: [2],
    keyword: '物理サーバー丸ごと占有・ソケット/コア単位BYOL ＝ Dedicated Hosts',
    explain: 'Dedicated Hostsは顧客専用の物理EC2サーバーを提供し、ソケット・物理コア・ホストIDの可視性があるため既存ライセンス持ち込み（BYOL）要件を満たせます。'
  },
  {
    id: 'Q65', domain: 4, multi: false,
    q: 'これからオンプレミスのシステムをAWSへ移行する計画を立てています。実際にAWSリソースを作成する「前」に、想定構成（EC2台数・S3容量・RDS等）を入力して月額コストを事前見積もりできる無料ツールはどれですか？',
    options: ['AWS Cost Explorer', 'AWS Pricing Calculator', 'AWS Budgets', 'AWS Cost & Usage Report'],
    answer: [1],
    keyword: '構築「前」の月額コスト見積もり ＝ AWS Pricing Calculator',
    explain: '導入・移行前の事前見積もりはAWS Pricing Calculatorです。利用開始後のコスト推移可視化・予測はCost Explorer、上限アラートはAWS Budgetsです。'
  },
  {
    id: 'Q66', domain: 4, multi: false,
    q: '財務部門から「毎月のAWS利用料が$1,000を超えそうになった時点で、自動的に担当者へメール通知が飛ぶようにしてほしい」と依頼されました。最も適切なAWSサービスはどれですか？',
    options: ['AWS Pricing Calculator', 'AWS Cost Explorer', 'AWS Budgets', 'AWS Trusted Advisor'],
    answer: [2],
    keyword: '予算上限の設定と超過/予測超過アラート ＝ AWS Budgets',
    explain: 'AWS Budgetsは実績値または予測値が設定した予算閾値を超えた際にメールやSNSへ自動通知（さらにIAMアクション制御も可能）できるサービスです。'
  },
  {
    id: 'Q67', domain: 4, multi: false,
    q: '複数の事業部がそれぞれ別のAWSアカウントを運用しています。請求書を1つにまとめ、さらに全アカウントのS3利用量やデータ転送量を合算してボリュームディスカウントを適用させ、リザーブドインスタンスの割引枠も共有するにはどのサービスを使いますか？',
    options: ['AWS Cost Explorer', 'AWS Organizations（一括請求 / Consolidated Billing）', 'AWS Trusted Advisor', 'AWS Artifact'],
    answer: [1],
    keyword: '複数アカウントの一括請求・ボリューム割引合算・RI共有 ＝ AWS Organizations',
    explain: 'AWS Organizationsの一括請求（Consolidated Billing）を使うと、全アカウントの支払いを一本化し、使用量合算によるボリュームディスカウントやRI/Savings Plansの割引共有が可能になります。'
  },
  {
    id: 'Q68', domain: 4, multi: false,
    q: 'アカウント内のリソースを自動診断し、「未使用のEC2やアイドル状態のRDSがないか（コスト最適化）」「S3バケットが公開されていないか（セキュリティ）」「サービス上限に近づいていないか」など5領域でベストプラクティスの改善提案をしてくれるサービスはどれですか？',
    options: ['AWS Trusted Advisor', 'Amazon Inspector', 'AWS Cost Explorer', 'AWS Pricing Calculator'],
    answer: [0],
    keyword: 'コスト・性能・セキュリティ・耐障害性・サービス制限の5領域診断 ＝ AWS Trusted Advisor',
    explain: 'AWS Trusted Advisorはアカウント全体を5つのカテゴリでリアルタイム診断し、コスト削減やセキュリティ強化の具体的な推奨事項を提示します。'
  },
  {
    id: 'Q69', domain: 4, multi: false,
    q: '【2026年最新サポートプラン】本番ワークロードを運用する企業が、24時間365日の技術サポート、ビジネスクリティカル障害時の30分以内の応答、AWS Support API、および500以上のTrusted Advisorチェックを最も低コストで導入したい場合、どのサポートプランが推奨されますか？',
    options: ['Basic Support', 'AWS Business Support+', 'AWS Enterprise Support', 'AWS Unified Operations'],
    answer: [1],
    keyword: '本番最小推奨・24/7・30分応答・Trusted Advisor全チェック ＝ AWS Business Support+',
    explain: '2026年現在の最新サポート体系では、本番環境の最小推奨プランはAWS Business Support+（月額$29〜、30分以内応答、24/7サポート、Support API、500+ Trusted Advisorチェック、生成AI支援）です。専任TAMや15分応答が必要な場合はEnterprise Supportを選びます。'
  },
  {
    id: 'Q70', domain: 4, multi: true,
    q: '【2つ選べ】【2026年最新サポートプラン】AWS Enterprise SupportおよびAWS Unified Operationsの特徴として正しいものを2つ選んでください。',
    options: [
      'AWS Enterprise Supportでは、専任のテクニカルアカウントマネージャー（TAM）とビジネスクリティカル障害時の15分以内応答が提供される',
      'AWS Unified Operationsは最上位プランであり、専任のエキスパートチームとクリティカル障害時の5分以内応答が提供される',
      'Basic Supportプランでも専任TAMと24時間365日の電話技術サポートが無料で利用できる',
      'AWS Business Support+プランにはクリティカル障害時の5分以内応答が含まれる',
      'AWSサポートプランでは請求やアカウントに関する問い合わせは有料プラン限定である'
    ],
    answer: [0, 1],
    keyword: 'Enterprise＝専任TAM・15分応答 / Unified Operations＝専任チーム・5分応答',
    explain: '2026年最新体系では、Enterprise Support（専任TAM・15分応答）と最上位のUnified Operations（専任チーム・5分応答）が上位プランです。なお請求・アカウント問い合わせは無料のBasic Supportでも利用できます。'
  }
];

// =========================================================================
// 7. OUTPUT DOJO PROMPTS (20 Free-Form Explanation Challenges for AI/Offline Grading)
// =========================================================================
const OUTPUT_PROMPTS = [
  // --- Domain 1 (5 prompts) ---
  {
    id: 'O01', domain: 1, level: '基礎',
    title: 'AWSクラウドを使う「6つのメリット」を上司に説明しよう',
    scenario: 'ITに詳しくない部長から「うちも自社サーバーをやめてAWSにするメリットって何なの？」と聞かれました。専門用語をかみ砕いて3つ以上のメリットを自分の言葉で説明してみてください。',
    hint: '①初期費用と従量課金 ②アクセス急増時の伸縮 ③サーバー調達の速さ ④物理管理からの解放 ⑤規模の経済 ⑥世界展開 の中から具体例を交えて説明すると高得点！',
    rubric: [
      { label: '固定費を変動費に（初期費用不要・従量課金）', terms: ['固定費', '変動費', '初期', '従量', '使った分', 'capex', 'opex'] },
      { label: 'キャパシティ予測不要・弾力性（自動伸縮）', terms: ['予測', '弾力', '伸縮', '増減', 'スケール', '繁忙', '無駄'] },
      { label: 'スピードと俊敏性（すぐ調達・実験できる）', terms: ['スピード', '俊敏', '数分', 'すぐ', '素早', '迅速', '実験'] },
      { label: 'データセンター運用からの解放（本業に集中）', terms: ['データセンター', '物理', '保守', '運用', '本業', 'ビジネス'] },
      { label: '規模の経済 / 世界展開', terms: ['規模の経済', '安く', '値下げ', '世界', 'グローバル', 'リージョン'] }
    ],
    modelAnswer: '最大のメリットは、高額なサーバーを最初に買う固定費をやめ、電気のように「使った分だけ払う変動費（従量課金）」に変えられることです。また、アクセスが増えた時だけサーバーを増やし減ったら縮める「弾力性」があるため、無駄な事前予測が不要になります。さらに数分で環境を作れる俊敏性により新規事業を素早く試せ、物理サーバーの保守運用をAWSに任せて自社の本業に集中できる点も大きな強みです。'
  },
  {
    id: 'O02', domain: 1, level: '頻出',
    title: 'Well-Architected Frameworkの「6つの柱」を説明しよう',
    scenario: 'プロジェクトの設計レビューで「AWS Well-Architected Frameworkの6つの柱って何だっけ？特に最近の新しい柱も含めて教えて」と質問されました。',
    hint: '6つすべての名前と、それぞれが「何を良くするための柱か」を一言ずつ添えましょう。特に6番目（環境負荷）を忘れずに！',
    rubric: [
      { label: '運用上の優秀性（自動化・継続改善）', terms: ['運用', '優秀性', '自動化', '改善', 'iac'] },
      { label: 'セキュリティ（保護・最小権限・暗号化）', terms: ['セキュリティ', '保護', '暗号', '権限'] },
      { label: '信頼性（障害復旧・稼働継続）', terms: ['信頼性', '障害', '復旧', '可用'] },
      { label: 'パフォーマンス効率（最適リソース・サーバーレス）', terms: ['パフォーマンス', '効率', '性能'] },
      { label: 'コスト最適化（無駄削減）', terms: ['コスト', '最適化', '費用', '削減'] },
      { label: '持続可能性（環境負荷・CO2削減）', terms: ['持続可能', 'サステナ', '環境', 'co2', '省エネ', 'エネルギー'] }
    ],
    modelAnswer: 'AWSで良いシステムを設計するための6つの基準です。①運用上の優秀性（コード化や小さな変更で継続改善）、②セキュリティ（データ保護と最小権限）、③信頼性（障害からの自動復旧と稼働継続）、④パフォーマンス効率（最適なリソース選択）、⑤コスト最適化（無駄を省き価値最大化）、⑥持続可能性（エネルギー消費や環境負荷の最小化）の6つです。'
  },
  {
    id: 'O03', domain: 1, level: '実践',
    title: 'クラウド移行戦略「7R」の主要な違いを説明しよう',
    scenario: 'オンプレミスのシステムをAWSへ移行する計画会議で、「Rehost・Replatform・Refactor・Repurchaseの違い」を分かりやすく説明してください。',
    hint: '「そのまま移す」「少し変えて移す」「本格的に作り直す」「SaaSへ買い替える」の4軸と、どんな状況で選ぶかを整理しましょう。',
    rubric: [
      { label: 'Rehost（変更せずそのまま移行＝リフト＆シフト）', terms: ['rehost', 'リホスト', 'そのまま', 'リフト', '変更せず', '変更なし'] },
      { label: 'Replatform（一部をマネージド化など小規模改善）', terms: ['replatform', 'リプラットフォーム', 'rds', '一部', '少し', 'マネージド'] },
      { label: 'Refactor（サーバーレス等へ本格的に再設計）', terms: ['refactor', 'リファクタ', '作り直', '再設計', 'サーバーレス', 'クラウドネイティブ'] },
      { label: 'Repurchase（SaaS等へ買い替え＝ドロップ＆ショップ）', terms: ['repurchase', 'リパーチェス', '買い替', 'saas', 'ドロップ'] }
    ],
    modelAnswer: 'Rehost（リフト＆シフト）は既存アプリを変更せずそのままEC2へ移す最も速い方法です。Replatformはアプリの核は変えずDBだけRDSにするなど一部を最適化して移行します。Refactorはサーバーレスやマイクロサービスへ本格的に作り直す戦略で、Repurchaseは自社運用をやめてSaaS製品へ買い替える戦略です。期限が短いならRehost、長期メリットを最大化するならRefactorを選びます。'
  },
  {
    id: 'O04', domain: 1, level: '基礎',
    title: '「弾力性」「俊敏性」「疎結合」の違いを説明しよう',
    scenario: 'クラウド学習を始めた同僚から「弾力性（Elasticity）と俊敏性（Agility）って似てない？あと疎結合って何がいいの？」と聞かれました。',
    hint: '弾力性＝負荷に合わせた自動伸縮、俊敏性＝開発や調達のスピード、疎結合＝部品を切り離して障害の連鎖を防ぐ、と対比させましょう。',
    rubric: [
      { label: '弾力性（需要に応じた自動的な拡大・縮小）', terms: ['弾力', 'elastic', '需要', '自動', '拡大', '縮小', '増減'] },
      { label: '俊敏性（リソースをすぐ調達し素早く開発・実験）', terms: ['俊敏', 'agil', '数分', '開発', '実験', 'スピード', '調達'] },
      { label: '疎結合（依存を減らし障害連鎖を防ぐ・SQSなど）', terms: ['疎結合', '依存', '障害', '連鎖', 'sqs', '切り離', '単一障害'] }
    ],
    modelAnswer: '弾力性はアクセス増減に合わせてサーバー台数を自動で拡大・縮小できる性質です。一方、俊敏性は必要な環境を数分で調達でき、新しいアイデアを素早く試せる開発スピードの速さを指します。疎結合はシステム同士の依存関係を減らす設計（SQSでつなぐ等）で、1つの部品が故障してもシステム全体が止まるのを防げます。'
  },
  {
    id: 'O05', domain: 1, level: '実践',
    title: 'IaaS / PaaS / SaaSとハイブリッドクラウドを説明しよう',
    scenario: '新人研修で、クラウドの3つのサービスモデル（IaaS/PaaS/SaaS）の違いをAWSの具体例付きで説明し、どんな企業がハイブリッドクラウドを選ぶかも教えてください。',
    hint: 'IaaS＝EC2（OS管理は自分）、PaaS＝Elastic Beanstalk（コードだけ載せる）、SaaS＝完成済みアプリ。ハイブリッドはオンプレとAWSの併用（法規制や段階的移行）。',
    rubric: [
      { label: 'IaaS（仮想サーバー等の基盤・例EC2）', terms: ['iaas', 'ec2', 'インフラ', '仮想サーバー', 'os'] },
      { label: 'PaaS（実行環境・例Elastic Beanstalk）', terms: ['paas', 'beanstalk', 'プラットフォーム', 'コード'] },
      { label: 'SaaS（完成済みソフト・例WorkMail等）', terms: ['saas', '完成', 'ソフト', 'メール', 'アプリ'] },
      { label: 'ハイブリッドクラウド（オンプレ＋AWSの併用理由）', terms: ['ハイブリッド', 'オンプレ', '併用', '規制', '段階'] }
    ],
    modelAnswer: 'IaaSはEC2のように仮想サーバーの土台を借りてOSは自分で管理するモデルです。PaaSはElastic BeanstalkのようにOS管理をAWSに任せアプリコードだけ載せるモデル、SaaSは完成済みソフトをそのまま使うモデルです。また、法規制で一部の機密データを自社に残す必要がある場合や段階的に移行したい場合は、オンプレミスとAWSをつないで併用するハイブリッドクラウドを選びます。'
  },

  // --- Domain 2 (5 prompts) ---
  {
    id: 'O06', domain: 2, level: '頻出',
    title: '「AWS責任共有モデル」をEC2とRDSの違いまで含めて説明しよう',
    scenario: 'セキュリティ担当者に「AWSを使えばセキュリティは全部Amazonがやってくれるんだよね？」と聞かれました。誤解を解きつつ、EC2とRDSでの違いも説明してください。',
    hint: '「クラウドのセキュリティ（物理・基盤）＝AWS」「クラウド内のセキュリティ（データ・IAM・暗号化）＝顧客」。EC2のゲストOSパッチは顧客、RDSのOS/DBパッチはAWS！',
    rubric: [
      { label: 'AWSの責任（クラウド「の」セキュリティ：物理・ハード・仮想化）', terms: ['のセキュリティ', '物理', 'データセンター', 'ハードウェア', 'ハイパーバイザ', '仮想化'] },
      { label: '顧客の責任（クラウド「内」のセキュリティ：データ・IAM・暗号化）', terms: ['内', 'データ', 'iam', '暗号化', 'アクセス', 'セキュリティグループ'] },
      { label: 'EC2のゲストOSパッチは顧客責任', terms: ['ec2', 'ゲストos', 'osパッチ', 'パッチ'] },
      { label: 'RDSのOS/DBパッチはAWS責任（マネージドで境界が変わる）', terms: ['rds', 'マネージド', 'db', 'aws側', 'awsの責任'] }
    ],
    modelAnswer: 'いいえ、AWSと利用者で役割分担する「責任共有モデル」です。AWSはデータセンターの物理警備やサーバー機器、仮想化基盤など「クラウドのセキュリティ」を守ります。一方、保存データや暗号化、IAMのアクセス権限など「クラウド内のセキュリティ」は利用者の責任です。またサービスによって境界が変わり、EC2のゲストOSパッチ適用は利用者責任ですが、マネージドDBのRDSではOSやDBエンジンのパッチはAWSが担当します。'
  },
  {
    id: 'O07', domain: 2, level: '頻出',
    title: 'IAMのベストプラクティス（ルートユーザー保護とIAMロール）を説明しよう',
    scenario: 'AWSアカウントを新しく作ったばかりのチームメンバーに、「最初にやるべきルートユーザー対策」と「EC2からS3へ安全にアクセスさせる方法」を教えてください。',
    hint: 'ルートユーザー（MFA有効化・アクセスキーを作らない・普段使い禁止）、最小権限の原則、EC2へのアクセスはアクセスキー埋め込みではなくIAMロール！',
    rubric: [
      { label: 'ルートユーザーにMFA設定＆普段使い禁止（アクセスキー作成しない）', terms: ['ルート', 'mfa', '多要素', '普段', '日常', 'アクセスキー'] },
      { label: 'IAMユーザー・グループ＋最小権限の原則', terms: ['iamユーザー', 'グループ', '最小権限', '必要最小限'] },
      { label: 'EC2からS3へはIAMロール（一時的認証情報）をアタッチ', terms: ['iamロール', 'ロール', '一時', 'アタッチ', '埋め込'] }
    ],
    modelAnswer: '最初に全権限を持つルートユーザーへ必ずMFA（多要素認証）を設定し、アクセスキーは作らず日常作業では使わないようにします。普段の運用は個人ごとのIAMユーザーを作成し、IAMグループに「最小権限の原則」で必要最小限のポリシーを付与します。また、EC2上のアプリからS3へアクセスする際はアクセスキーをコードに書かず、S3権限を持つIAMロールをEC2にアタッチして一時的な認証情報で安全に連携させます。'
  },
  {
    id: 'O08', domain: 2, level: '頻出',
    title: 'WAF・Shield・GuardDuty・Inspector・Macieの使い分けを説明しよう',
    scenario: 'セキュリティ対策の企画会議で「AWSのセキュリティサービスって名前が似てて分からない！5つの違いを一言ずつ教えて」と頼まれました。',
    hint: 'DDoS、SQLインジェクション/XSS、AI脅威検知、脆弱性スキャン、S3個人情報(PII)検出、それぞれどのサービスか結びつけましょう！',
    rubric: [
      { label: 'AWS Shield（DDoS防御・Standard無料）', terms: ['shield', 'ddos'] },
      { label: 'AWS WAF（SQLインジェクション・XSSなどWeb攻撃防御）', terms: ['waf', 'sql', 'xss', 'web'] },
      { label: 'Amazon GuardDuty（AIによる脅威・不正アクセス検知）', terms: ['guardduty', '脅威', '不正', '異常', 'マイニング'] },
      { label: 'Amazon Inspector（EC2/コンテナ/Lambdaの脆弱性診断）', terms: ['inspector', '脆弱性', 'スキャン', 'cve'] },
      { label: 'Amazon Macie（S3内の個人情報・PII検出）', terms: ['macie', '個人情報', 'pii', '機密', 's3'] }
    ],
    modelAnswer: 'AWS ShieldはDDoS攻撃からの防御（Standardは全顧客無料）、AWS WAFはSQLインジェクションやXSSなどWebアプリへの攻撃を防ぐファイアウォールです。Amazon GuardDutyはログをAI監視して不正アクセスなどの脅威を検知し、Amazon InspectorはEC2やコンテナのソフトウェア脆弱性を自動診断します。Amazon MacieはS3内に誤って置かれたクレジットカード番号などの個人情報（PII）をAIで自動発見します。'
  },
  {
    id: 'O09', domain: 2, level: '実践',
    title: 'CloudWatch・CloudTrail・AWS Configの違いを説明しよう',
    scenario: '障害調査とセキュリティ監査のルール作りで、「パフォーマンス監視」「誰が削除したかの追跡」「設定違反チェック」にどのサービスを使うべきか説明してください。',
    hint: 'CloudWatch＝CPUやログの監視・アラーム、CloudTrail＝誰がいつどのAPI操作をしたか、AWS Config＝構成の変更履歴とルール準拠チェック。',
    rubric: [
      { label: 'Amazon CloudWatch（CPU等のメトリクス監視・ログ・アラーム）', terms: ['cloudwatch', 'cpu', 'メトリクス', 'パフォーマンス', 'アラーム'] },
      { label: 'AWS CloudTrail（誰がいつ操作したかのAPI監査ログ）', terms: ['cloudtrail', '誰が', 'api', '操作', '監査'] },
      { label: 'AWS Config（設定変更履歴とルール準拠チェック）', terms: ['config', '設定', '構成', '履歴', '準拠', 'ルール'] }
    ],
    modelAnswer: 'Amazon CloudWatchはEC2のCPU使用率やアプリログなどのパフォーマンスを監視し、閾値を超えたらアラームを出すサービスです。AWS CloudTrailは「誰が・いつ・どのリソースを削除・変更したか」というAPI操作履歴（監査ログ）を記録します。AWS Configはリソースの設定が時系列でどう変化したかを記録し、「暗号化されていないS3」などのルール違反を自動検知します。'
  },
  {
    id: 'O10', domain: 2, level: '実践',
    title: '暗号化（保管時・転送中）と監査レポート取得の仕組みを説明しよう',
    scenario: '金融系クライアントから「データの暗号化（保存と通信）、DBパスワード管理、あとAWSのISO/SOC監査報告書の入手方法を教えて」と質問されました。',
    hint: '保管時暗号化＝KMS、転送中HTTPS証明書＝ACM、DBパスワード自動ローテーション＝Secrets Manager、監査レポート＝AWS Artifact。',
    rubric: [
      { label: 'AWS KMS（保管データの暗号化キー管理）', terms: ['kms', '保管', '暗号化キー'] },
      { label: 'AWS Certificate Manager / ACM（転送中HTTPSのSSL/TLS証明書）', terms: ['acm', 'certificate', 'ssl', 'tls', 'https', '転送'] },
      { label: 'AWS Secrets Manager（パスワード保管・自動ローテーション）', terms: ['secrets manager', 'パスワード', 'ローテーション', 'シークレット'] },
      { label: 'AWS Artifact（ISO/SOC等のコンプライアンス監査レポートDL）', terms: ['artifact', '監査', 'レポート', 'iso', 'soc', 'コンプライアンス'] }
    ],
    modelAnswer: 'S3やRDSなどの保管時データはAWS KMSで暗号化キーを管理して暗号化します。通信経路（転送中）はAWS Certificate Manager（ACM）でSSL/TLS証明書を無料発行・自動更新しHTTPS化します。DBパスワードはコードに書かずAWS Secrets Managerで安全に保管し自動ローテーションします。またAWS側のISO 27001やSOC 2などの第三者監査レポートは、AWS Artifactからいつでも無料でダウンロードできます。'
  },

  // --- Domain 3 (6 prompts) ---
  {
    id: 'O11', domain: 3, level: '頻出',
    title: 'リージョン・AZ・エッジロケーションの違いと高可用性設計を説明しよう',
    scenario: 'グローバルに展開するWebサービスの設計会議で、「リージョンを選ぶ基準」「高可用性（マルチAZ）の仕組み」「世界中のユーザーへの高速配信方法」を説明してください。',
    hint: 'リージョン選定の4基準（法規制・遅延・サービス・料金）、複数AZ分散による高可用性、エッジロケーション＋CloudFrontによるCDNキャッシュ配信。',
    rubric: [
      { label: 'リージョン（地理的エリア・選定4基準：法規制/遅延/サービス/料金）', terms: ['リージョン', '法規制', 'データ主権', '遅延', '料金', '距離'] },
      { label: 'AZ（独立データセンター・マルチAZで高可用性）', terms: ['az', 'アベイラビリティ', 'マルチaz', '複数', '高可用', '冗長'] },
      { label: 'エッジロケーション＋CloudFront（キャッシュで低遅延配信）', terms: ['エッジ', 'cloudfront', 'cdn', 'キャッシュ', '低遅延', '高速'] }
    ],
    modelAnswer: 'リージョンは東京や米国などの独立した地理的エリアで、法規制（データ主権）・ユーザーとの距離（遅延）・対応サービス・料金の4基準で選びます。1リージョン内には電源や物理距離が分離された複数のAZ（アベイラビリティーゾーン）があり、システムを複数AZに分散配置（マルチAZ）することで停電や災害でも止まらない高可用性を実現します。さらに画像や動画は世界中のエッジロケーションを使うAmazon CloudFrontでキャッシュ配信し、低遅延化します。'
  },
  {
    id: 'O12', domain: 3, level: '頻出',
    title: 'セキュリティグループとネットワークACLの違いを説明しよう',
    scenario: 'VPCのネットワーク設計レビューで、「セキュリティグループとNACLってどっちもファイアウォールだけど、どう違うの？特定の悪質IPだけブロックしたい時はどっち？」と聞かれました。',
    hint: '適用単位（インスタンス vs サブネット）、ステートフル vs ステートレス、許可のみ vs 許可＆拒否！特定IPの拒否はNACL！',
    rubric: [
      { label: 'セキュリティグループ（インスタンス単位・ステートフル・許可のみ）', terms: ['セキュリティグループ', 'sg', 'インスタンス', 'ステートフル', '許可のみ'] },
      { label: 'ネットワークACL（サブネット単位・ステートレス・許可と拒否の両方）', terms: ['nacl', 'ネットワークacl', 'サブネット', 'ステートレス', '拒否'] },
      { label: '特定IPブロックには明示的拒否ができるNACLを使う', terms: ['ブロック', '特定ip', '拒否ルール', '明示的'] }
    ],
    modelAnswer: 'セキュリティグループはEC2インスタンス単位で適用されるステートフルなファイアウォールで、「許可ルールのみ」設定でき、戻りの通信は自動で許可されます。一方、ネットワークACL（NACL）はサブネット単位で適用されるステートレスなファイアウォールで、許可と拒否の両方のルールを番号順に評価します。そのため特定の悪質IPを明示的にブロックしたい場合はNACLを使用します。'
  },
  {
    id: 'O13', domain: 3, level: '頻出',
    title: 'EC2・Lambda・Fargate・Elastic Beanstalkの選び方を説明しよう',
    scenario: 'アプリ開発チームから「仮想サーバー、サーバーレス、コンテナ、PaaSのどれをどんな時に選べばいい？」と相談されました。',
    hint: 'OS自由設定＝EC2、イベント駆動の短時間処理＝Lambda、コンテナでEC2管理不要＝Fargate、コードだけ渡してWeb環境構築＝Elastic Beanstalk。',
    rubric: [
      { label: 'Amazon EC2（OSや環境を自由に制御する仮想サーバー）', terms: ['ec2', '仮想サーバー', 'os', '自由'] },
      { label: 'AWS Lambda（サーバーレス・イベント駆動・実行時間課金）', terms: ['lambda', 'サーバーレス', 'イベント', '実行時間'] },
      { label: 'AWS Fargate（ECS/EKSのコンテナをサーバー管理なしで実行）', terms: ['fargate', 'コンテナ', 'ecs', 'eks'] },
      { label: 'AWS Elastic Beanstalk（コードを置くだけでWeb環境自動構築）', terms: ['beanstalk', 'paas', 'コード', '自動構築'] }
    ],
    modelAnswer: 'OSレベルから細かく設定したい汎用用途には仮想サーバーのAmazon EC2を選びます。S3アップロード時などイベント駆動で短時間だけ実行しサーバー管理をゼロにしたいならAWS Lambdaが最適です。Dockerコンテナを裏側のEC2管理なしで動かしたい場合はECS/EKSとAWS Fargateを組み合わせます。また既存のWebアプリコードをアップロードするだけで手軽に環境を自動構築したい場合はAWS Elastic Beanstalkを使います。'
  },
  {
    id: 'O14', domain: 3, level: '頻出',
    title: 'S3・EBS・EFSの違いとS3ストレージクラスの選び方を説明しよう',
    scenario: 'ストレージ設計の相談で「S3・EBS・EFSの使い分け」と「アクセス頻度が読めないデータ＆7年保存の法定ログに最適なS3クラス」を教えてください。',
    hint: 'S3＝オブジェクト（画像/バックアップ）、EBS＝EC2専用のブロックディスク、EFS＝複数Linux EC2の共有フォルダ。頻度不明＝Intelligent-Tiering、最安長期保存＝Glacier Deep Archive。',
    rubric: [
      { label: 'Amazon S3（オブジェクトストレージ・高耐久・大容量）', terms: ['s3', 'オブジェクト', 'イレブンナイン', 'バックアップ', '静的'] },
      { label: 'Amazon EBS（1台のEC2専用ブロックストレージ）', terms: ['ebs', 'ブロック', '1台', 'ディスク', '同一az'] },
      { label: 'Amazon EFS（複数Linux EC2から同時共有できるファイルストレージ）', terms: ['efs', 'ファイル', '共有', '複数', 'nfs'] },
      { label: 'S3 Intelligent-Tiering（アクセス頻度不明・自動最適化）', terms: ['intelligent', 'インテリジェント', '自動', '予測'] },
      { label: 'S3 Glacier Deep Archive（最安の長期アーカイブ）', terms: ['deep archive', 'glacier', 'グレーシャー', '長期', 'アーカイブ', '最安'] }
    ],
    modelAnswer: 'Amazon S3は耐久性99.999999999%のオブジェクトストレージで画像やバックアップに最適です。Amazon EBSは同一AZ内のEC2に繋ぐ仮想ハードディスク（ブロック）、Amazon EFSは複数AZのLinux EC2から同時共有できるファイルストレージです。S3クラス選びでは、アクセス頻度が読めないデータには自動最適化してくれる「S3 Intelligent-Tiering」、7年間ほぼ見ない法定ログには最安の「S3 Glacier Deep Archive」を選びます。'
  },
  {
    id: 'O15', domain: 3, level: '実践',
    title: 'RDS/Aurora・DynamoDB・Redshift・ElastiCacheの使い分けを説明しよう',
    scenario: '新規ECサイトの構成検討で、「商品マスタ」「カート・セッション」「頻出検索のキャッシュ」「過去5年分の売上BI分析」にそれぞれどのAWSデータベースを使うべきか提案してください。',
    hint: 'SQL業務データ＝RDS/Aurora、超低遅延NoSQL＝DynamoDB、インメモリキャッシュ＝ElastiCache、大規模集計DWH＝Redshift。',
    rubric: [
      { label: 'RDS / Aurora（リレーショナルDB・SQL）', terms: ['rds', 'aurora', 'リレーショナル', 'sql', 'マスタ'] },
      { label: 'DynamoDB（サーバーレスNoSQL・1桁ミリ秒）', terms: ['dynamodb', 'nosql', 'キーバリュー', 'ミリ秒', 'カート', 'セッション'] },
      { label: 'ElastiCache（インメモリキャッシュ・Redis/Memcached）', terms: ['elasticache', 'キャッシュ', 'メモリ', 'redis'] },
      { label: 'Redshift（データウェアハウス・大規模BI分析）', terms: ['redshift', 'ウェアハウス', 'dwh', 'bi', '分析', '集計'] }
    ],
    modelAnswer: '整合性が重要な商品・注文データにはリレーショナルDBのAmazon RDSまたは超高速・高耐久なAmazon Auroraを使います。アクセスが集中するカートやセッション情報には1桁ミリ秒応答で自動スケールするNoSQLのAmazon DynamoDBが最適です。頻繁に読まれる検索結果はインメモリキャッシュのAmazon ElastiCacheで高速化し、過去5年分の大規模売上分析にはデータウェアハウスのAmazon Redshiftを採用します。'
  },
  {
    id: 'O16', domain: 3, level: '実践',
    title: 'SQS・SNS・CloudFormation・Bedrockの役割を説明しよう',
    scenario: 'モダンなアプリ開発チームに向けて、「注文処理の疎結合」「メール一斉通知」「インフラ構築のコード化」「生成AI機能の組み込み」に使うAWSサービスをそれぞれ紹介してください。',
    hint: '疎結合キュー＝SQS、Pub/Sub通知＝SNS、IaCテンプレート＝CloudFormation、生成AI基盤モデルAPI＝Bedrock！',
    rubric: [
      { label: 'Amazon SQS（メッセージキュー・疎結合）', terms: ['sqs', 'キュー', '疎結合'] },
      { label: 'Amazon SNS（Pub/Sub・一斉通知）', terms: ['sns', '通知', 'メール', 'pub/sub', '一斉'] },
      { label: 'AWS CloudFormation（テンプレートでIaC自動構築）', terms: ['cloudformation', 'iac', 'コード', 'テンプレート', '再現'] },
      { label: 'Amazon Bedrock（生成AIの基盤モデルをAPI利用）', terms: ['bedrock', '生成ai', '基盤モデル', 'api'] }
    ],
    modelAnswer: '注文受付と後続処理を疎結合にしてスパイク負荷を吸収するにはメッセージキューのAmazon SQSを使います。メールやSMS等へ一斉通知するにはPub/Sub型のAmazon SNSが最適です。開発・本番のAWS環境をテンプレートから自動再現するIaCにはAWS CloudFormationを使用し、インフラ管理なしでClaude等の生成AI基盤モデルをアプリへ組み込むにはAmazon Bedrockを活用します。'
  },

  // --- Domain 4 (4 prompts) ---
  {
    id: 'O17', domain: 4, level: '頻出',
    title: 'EC2の5つの購入オプションの使い分けを説明しよう',
    scenario: '経理と開発の合同ミーティングで、「オンデマンド・Savings Plans・リザーブド・スポット・Dedicated Hosts」をどんなワークロードに選ぶべきか説明してください。',
    hint: '定価で短期＝オンデマンド、柔軟な1-3年割引＝Savings Plans、定常固定＝RI、中断OKで最大90%OFF＝スポット、物理占有/BYOL＝Dedicated Hosts。',
    rubric: [
      { label: 'オンデマンド（短期・予測不能・初期費用なし）', terms: ['オンデマンド', '短期', '予測不', 'テスト'] },
      { label: 'Savings Plans / リザーブド（1年/3年コミットで大幅割引）', terms: ['savings plans', 'リザーブド', '1年', '3年', 'コミット', '割引'] },
      { label: 'スポット（最大90%OFF・2分前中断リスク・バッチ向け）', terms: ['スポット', '90%', '中断', 'バッチ'] },
      { label: 'Dedicated Hosts（物理サーバー占有・既存ライセンスBYOL）', terms: ['dedicated', '専有', '物理', 'ライセンス', 'byol'] }
    ],
    modelAnswer: '短期開発や負荷が読めない場合は初期費用なしのオンデマンドを使います。1〜3年継続稼働するならリザーブドインスタンスや、EC2・Fargate・Lambdaへ柔軟に割引が効くSavings Plansで最大72%削減できます。途中で中断されても再開できるバッチ処理は最大90%OFFのスポットインスタンスが最安です。また物理コア単位の既存ソフトライセンス（BYOL）が必要な場合は物理サーバーを占有するDedicated Hostsを選びます。'
  },
  {
    id: 'O18', domain: 4, level: '頻出',
    title: 'AWSコスト管理ツール4種の使い分けを説明しよう',
    scenario: '財務担当者から「導入前の見積もり」「毎月のグラフ分析」「予算オーバー通知」「無駄リソースの自動診断」にはどのAWSツールを使えばいいか聞かれました。',
    hint: '事前見積もり＝Pricing Calculator、過去分析＆将来予測＝Cost Explorer、予算アラート＝AWS Budgets、5領域自動診断＝Trusted Advisor！',
    rubric: [
      { label: 'AWS Pricing Calculator（構築前の事前見積もり）', terms: ['calculator', '見積', '事前', '構築前'] },
      { label: 'AWS Cost Explorer（過去コスト可視化・グラフ・予測）', terms: ['cost explorer', '可視化', 'グラフ', '過去', '推移'] },
      { label: 'AWS Budgets（予算上限設定と超過アラート通知）', terms: ['budgets', '予算', 'アラート', '通知', '超過'] },
      { label: 'AWS Trusted Advisor（コスト・セキュリティ等5領域の自動改善提案）', terms: ['trusted advisor', '診断', 'ベストプラクティス', '提案', '改善'] }
    ],
    modelAnswer: '導入・移行前の月額シミュレーションにはAWS Pricing Calculatorを使います。利用開始後のコスト推移をグラフで分析・将来予測するにはAWS Cost Explorer、設定した予算を超えそうな時にメール通知を受け取るにはAWS Budgetsを使います。さらに未使用リソースの発見やセキュリティ改善提案などアカウント全体の健康診断にはAWS Trusted Advisorを活用します。'
  },
  {
    id: 'O19', domain: 4, level: '実践',
    title: 'AWS Organizations（一括請求）とデータ転送課金のルールを説明しよう',
    scenario: '複数部署が別々のAWSアカウントを使っている会社で、「Organizationsでまとめる金銭的メリット」と「AWSのデータ転送で課金される向き（インバウンド vs アウトバウンド）」を説明してください。',
    hint: '一括請求＝支払一本化＋使用量合算によるボリューム割引＋RI/SP共有。データ転送＝AWSへ入る(インバウンド)は原則無料、外へ出る(アウトバウンド)が課金！',
    rubric: [
      { label: '請求書の一本化と使用量合算によるボリュームディスカウント', terms: ['一括請求', 'organizations', '合算', 'ボリューム', '割引'] },
      { label: 'RIやSavings Plansの割引枠を複数アカウント間で共有', terms: ['共有', 'ri', 'savings', 'リザーブド'] },
      { label: 'インバウンド（受信）は原則無料、アウトバウンド（送信）が課金対象', terms: ['インバウンド', 'アウトバウンド', '無料', '外', '送信', '出ていく'] }
    ],
    modelAnswer: 'AWS Organizationsの一括請求を使うと複数アカウントの支払いを1本化できるだけでなく、全アカウントのS3利用量などが合算されてボリュームディスカウントを受けられ、さらにリザーブドインスタンスやSavings Plansの割引枠もアカウント間で共有できます。またAWSのデータ転送は、インターネットからAWSへ入る通信（インバウンド）は原則無料で、AWSから外へ出る通信（アウトバウンド）に課金されるルールです。'
  },
  {
    id: 'O20', domain: 4, level: '頻出',
    title: '【2026年最新】AWSサポートプラン4体系の違いを説明しよう',
    scenario: '本番サービスを立ち上げるにあたり、「Basic・Business Support+・Enterprise Support・Unified Operationsの4プランの違いと、専任TAMが付くプラン」を上司に報告してください。',
    hint: 'Basic（無料・技術サポートなし）、Business Support+（本番最小推奨・30分応答・Trusted Advisor全チェック）、Enterprise Support（専任TAM・15分応答）、Unified Operations（最上位・専任チーム・5分応答）。',
    rubric: [
      { label: 'Basic Support（無料・請求/アカウント問い合わせのみ）', terms: ['basic', '無料', '請求'] },
      { label: 'AWS Business Support+（本番最小推奨・24/7・30分応答・Trusted Advisor全チェック）', terms: ['business support+', 'business', '本番', '30分', '24'] },
      { label: 'AWS Enterprise Support（専任TAM・15分応答）', terms: ['enterprise', 'tam', 'テクニカルアカウント', '15分'] },
      { label: 'AWS Unified Operations（最上位・専任チーム・5分応答）', terms: ['unified operations', 'unified', '5分', '専任チーム', '最上位'] }
    ],
    modelAnswer: '2026年現在のAWSサポートプランは4段階です。無料のBasic Supportは請求・アカウント対応のみで技術サポートはありません。本番環境の最小推奨はAWS Business Support+で、24時間365日の技術サポート・クリティカル30分以内応答・生成AI支援・Trusted Advisor全チェックとSupport APIが含まれます。専任のTAM（テクニカルアカウントマネージャー）と15分以内応答が欲しい場合はAWS Enterprise Support、ミッションクリティカル向けに専任チームと5分以内応答が必要な場合は最上位のAWS Unified Operationsを選びます。'
  }
];
