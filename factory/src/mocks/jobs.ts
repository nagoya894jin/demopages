export interface JobDepartment {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  heroImage: string;
  flowSteps: string[];
  jobTypes: {
    title: string;
    cards: {
      name: string;
      description: string;
      image: string;
    }[];
  };
  process: {
    title: string;
    steps: {
      label: string;
      description: string;
    }[];
  };
  schedule: {
    title: string;
    items: {
      time: string;
      activity: string;
      icon: string;
    }[];
  };
  charm: {
    title: string;
    voice: {
      number: string;
      title: string;
      text: string;
      image: string;
    };
    points: string[];
  };
  diagnosis: {
    title: string;
    chartPoints: {
      label: string;
      value: number;
    }[];
    description: string;
  };
  seniors: {
    title: string;
    members: {
      initials: string;
      name: string;
      year: string;
      image: string;
      comment: string;
    }[];
  };
}

export const departments: JobDepartment[] = [
  {
    id: 'production',
    label: '生産技術',
    title: '生産技術',
    subtitle: '高品質な製品を実現する、生産ラインを築く',
    heroImage: __BASE_PATH__ + 'images/fx-dept-production.jpg',
    flowSteps: ['生産技術', '工機', '品質統括', '総務人事'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: 'エンジン技術',
          description: '自動車用エンジンの設計・開発から生産技術まで一貫して担当。燃費性能や排出ガス規制への対応など、環境技術の最前線で活躍します。',
          image: __BASE_PATH__ + 'images/job-engine-tech.jpg',
        },
        {
          name: '駆動技術',
          description: 'トランスミッションや駆動系部品の生産技術を担当。高精度な加工技術と組み立て技術で、世界レベルの品質を実現します。',
          image: __BASE_PATH__ + 'images/job-drive-tech.jpg',
        },
        {
          name: '鋳造技術',
          description: 'エンジンブロックなどの鋳造部品の生産技術。高度な鋳造プロセスの設計と品質管理を通じて、軽量で高剛性な製品を生み出します。',
          image: __BASE_PATH__ + 'images/job-casting-tech.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '製品設計', description: '設計部門と連携し、生産性を考慮した設計レビュー' },
        { label: '工程設計', description: '加工・組み立て工程の最適化と設備選定' },
        { label: '治具設計', description: '専用治具・工具の設計と製作管理' },
        { label: '試作評価', description: '新製品の試作段階での品質評価と改善' },
        { label: '量産準備', description: '量産ラインの立ち上げと工程確立' },
        { label: '品質管理', description: '生産工程の品質監視と継続的改善活動' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・メール確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: '朝礼・本日の業務確認', icon: 'ri-team-line' },
        { time: '9:30', activity: '現場巡回・工程確認', icon: 'ri-walk-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: '設計レビュー会議', icon: 'ri-file-list-3-line' },
        { time: '15:00', activity: 'データ分析・報告書作成', icon: 'ri-bar-chart-box-line' },
        { time: '17:00', activity: '部門間調整・連絡', icon: 'ri-chat-1-line' },
        { time: '18:00', activity: '翌日準備・退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: 'ものづくりの最前線で、確かな手応えを感じる',
        text: '設計図から実際の製品が動き出すまでの過程に携われるのが生産技術の魅力です。試作が成功し、初めてエンジンが始動した瞬間の感動は言葉では表せません。',
        image: __BASE_PATH__ + 'images/voice-charm-01.jpg',
      },
      points: [
        '世界レベルの製造技術に触れられる',
        '設計から生産まで一貫した業務ができる',
        'チーム全体で目標達成の達成感を味わえる',
        '新技術導入に主体的に関与できる',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 90 },
        { label: 'チームワーク', value: 80 },
        { label: '現場重視', value: 95 },
        { label: '論理的思考', value: 85 },
        { label: 'コミュニケーション', value: 75 },
      ],
      description: '生産技術部門は、現場で直接製品に触れながら技術的な課題を解決する仕事です。論理的思考と実践力を兼ね備えた方に向いています。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'R.O',
          name: '大西 蓮',
          year: '2023年入社',
          image: __BASE_PATH__ + 'images/senior-tk.jpg',
          comment: 'エンジン技術で4年目。新しい生産ラインの立ち上げに携わり、毎日が成長の連続です。',
        },
        {
          initials: 'S.M',
          name: '森下 紗季',
          year: '2024年入社',
          image: __BASE_PATH__ + 'images/senior-mi.jpg',
          comment: '駆動技術で3年目。試作から量産までの工程設計を担当しています。',
        },
      ],
    },
  },
  {
    id: 'equipment',
    label: '工機',
    title: '工機',
    subtitle: '生産設備の設計・保守から工場全体の生産性向上を支える',
    heroImage: __BASE_PATH__ + 'images/fx-dept-equipment.jpg',
    flowSteps: ['工機', '生産技術', '生産管理', '品質統括'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: '設備設計',
          description: '生産ラインに導入する専用機械や自動化装置の設計・開発を担当。生産効率向上と省力化を実現します。',
          image: __BASE_PATH__ + 'images/job-equip-design.jpg',
        },
        {
          name: '設備保守',
          description: '工場設備のメンテナンス計画の立案と実行。予防保全活動を通じて、生産ラインの安定稼働を支えます。',
          image: __BASE_PATH__ + 'images/job-maintain.jpg',
        },
        {
          name: '設備工事',
          description: '新規設備導入時の施工管理から既存設備の改善工事まで。プロジェクトマネジメント能力が活かせます。',
          image: __BASE_PATH__ + 'images/job-construction.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '生産計画確認', description: '各部門からの設備ニーズをヒアリング' },
        { label: '設備選定・設計', description: '最適な設備の選定と専用機設計' },
        { label: '導入工事', description: '設備搬入から据え付けまでの施工管理' },
        { label: '試運転', description: '設備の性能確認と微調整' },
        { label: '定期点検', description: '計画的なメンテナンスと予防保全' },
        { label: '改善活動', description: '故障解析と設備改良による稼働率向上' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・前日の設備状況確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: '朝礼・本日の保全計画確認', icon: 'ri-team-line' },
        { time: '9:30', activity: '現場巡回・設備点検', icon: 'ri-tools-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: '設備改善会議', icon: 'ri-file-list-3-line' },
        { time: '15:00', activity: '図面作成・技術検討', icon: 'ri-pencil-ruler-2-line' },
        { time: '16:30', activity: '外部業者打ち合わせ', icon: 'ri-chat-1-line' },
        { time: '18:00', activity: '翌日準備・退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: '設備のスペシャリストとして、工場を支える誇り',
        text: '生産ラインが24時間止まらないように支えるのが工機の仕事です。難しいトラブルを解決した時の達成感は、何ものにも代えられません。',
        image: __BASE_PATH__ + 'images/voice-charm-02.jpg',
      },
      points: [
        '多様な設備に触れられる',
        'トラブル解決の達成感',
        '新設備導入のプロジェクト経験',
        'チーム全体の生産性向上に貢献',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 85 },
        { label: 'チームワーク', value: 80 },
        { label: '現場重視', value: 95 },
        { label: '論理的思考', value: 80 },
        { label: 'コミュニケーション', value: 85 },
      ],
      description: '工機部門は、機械いじりが好きでトラブル解決に喜びを感じる方に向いています。幅広い設備知識と現場対応力が求められます。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'Y.K',
          name: '片桐 悠真',
          year: '2022年入社',
          image: __BASE_PATH__ + 'images/senior-ys.jpg',
          comment: '設備保守で5年目。チームみんなで困難を乗り越える達成感が、この仕事の魅力です。',
        },
        {
          initials: 'H.H',
          name: '長谷 ひなの',
          year: '2025年入社',
          image: __BASE_PATH__ + 'images/senior-ak.jpg',
          comment: '設備設計で2年目。新しい自動化装置の設計に携わり、毎日が刺激に満ちています。',
        },
      ],
    },
  },
  {
    id: 'hr',
    label: '総務人事',
    title: '総務人事',
    subtitle: '社員と会社をつなぎ、働きやすい環境をつくる',
    heroImage: __BASE_PATH__ + 'images/fx-dept-hr.jpg',
    flowSteps: ['総務人事', '経理', 'コーポレートマネジメント'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: '人事',
          description: '採用から教育研修、評価制度の運用まで。社員のキャリア形成と組織の活性化を担当します。',
          image: __BASE_PATH__ + 'images/job-hr.jpg',
        },
        {
          name: '総務',
          description: '社内環境の整備、福利厚生制度の運営、各種手続きの管理など。社員が快適に働ける職場環境をつくります。',
          image: __BASE_PATH__ + 'images/job-general.jpg',
        },
        {
          name: '労務',
          description: '労働環境の整備、安全衛生管理、従業員の健康管理など。社員の安全と健康を守る重要な業務です。',
          image: __BASE_PATH__ + 'images/job-labor.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '計画立案', description: '年度ごとの人事・総務計画の策定' },
        { label: '採用活動', description: '新卒・中途採用の計画と実行' },
        { label: '研修実施', description: '新入社員研修や階層別教育の企画運営' },
        { label: '評価運用', description: '人事評価制度の運営とフィードバック' },
        { label: '福利厚生', description: '社内制度の改善と従業員満足度向上' },
        { label: '労務管理', description: '勤怠管理と労働環境の整備' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・メール確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: '採用選考書類確認', icon: 'ri-file-list-3-line' },
        { time: '10:00', activity: '面接対応', icon: 'ri-user-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: '部門訪問・社員ヒアリング', icon: 'ri-walk-line' },
        { time: '15:00', activity: '研修企画会議', icon: 'ri-team-line' },
        { time: '16:30', activity: '書類作成・報告', icon: 'ri-draft-line' },
        { time: '18:00', activity: '退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: '社員の成長を間近で見守るやりがい',
        text: '入社式で緊張している新入社員が、数年後に立派に活躍している姿を見るのは、人事担当として最高の喜びです。',
        image: __BASE_PATH__ + 'images/voice-charm-03.jpg',
      },
      points: [
        '社員の成長を近くで感じられる',
        '会社全体を俯瞰する視点が身につく',
        '人と向き合う仕事の充実感',
        '制度設計に主体的に関与できる',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 40 },
        { label: 'チームワーク', value: 95 },
        { label: '現場重視', value: 60 },
        { label: '論理的思考', value: 75 },
        { label: 'コミュニケーション', value: 95 },
      ],
      description: '総務人事部門は、人と向き合うことが好きで、組織の活性化に興味がある方に向いています。コミュニケーション能力と企画力が重要です。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'N.M',
          name: '三宅 直人',
          year: '2021年入社',
          image: __BASE_PATH__ + 'images/senior-rt.jpg',
          comment: '人事で6年目。採用から教育まで幅広く担当。社員の成長を見守る仕事に誇りを感じます。',
        },
        {
          initials: 'A.S',
          name: '杉浦 彩乃',
          year: '2024年入社',
          image: __BASE_PATH__ + 'images/senior-sm.jpg',
          comment: '総務で3年目。福利厚生制度の改善に携わり、社員の笑顔を増やす工夫をしています。',
        },
      ],
    },
  },
  {
    id: 'accounting',
    label: '経理',
    title: '経理',
    subtitle: '会社の経営基盤を数字で支える',
    heroImage: __BASE_PATH__ + 'images/fx-dept-accounting.jpg',
    flowSteps: ['経理', '総務人事', 'コーポレートマネジメント'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: '財務会計',
          description: '決算報告や財務諸表の作成、税務申告など。会社の経営状況を数字として正確に把握し、報告します。',
          image: __BASE_PATH__ + 'images/job-finance.jpg',
        },
        {
          name: '管理会計',
          description: '予算編成、原価管理、業績分析など。経営陣の意思決定を数字でサポートする重要な役割です。',
          image: __BASE_PATH__ + 'images/job-management.jpg',
        },
        {
          name: '資金管理',
          description: '資金繰り計画の立案、銀行との交渉、投資計画の検討など。会社の血液である資金の管理を担当します。',
          image: __BASE_PATH__ + 'images/job-funding.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '伝票処理', description: '日次の入出金伝票の計上と審査' },
        { label: '月次決算', description: '毎月の損益計算書・貸借対照表の作成' },
        { label: '予算管理', description: '各部門の予算実行状況のモニタリング' },
        { label: '原価分析', description: '製造原価の集計と分析報告' },
        { label: '年次決算', description: '年度決算の編成と監査対応' },
        { label: '税務対応', description: '法人税等の申告書作成と税務署対応' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・前日の入出金確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: '伝票審査・計上作業', icon: 'ri-file-list-3-line' },
        { time: '10:30', activity: '部門予算照会対応', icon: 'ri-chat-1-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: '月次資料作成', icon: 'ri-bar-chart-box-line' },
        { time: '15:00', activity: '経営会議資料準備', icon: 'ri-presentation-line' },
        { time: '16:30', activity: '翌日業務準備・確認', icon: 'ri-calendar-check-line' },
        { time: '18:00', activity: '退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: '数字で会社の健康状態を見守る充実感',
        text: '経理の数字には会社のすべてが表れています。正確な数字を届けることで、経営陣の重要な判断をサポートできるのが誇りです。',
        image: __BASE_PATH__ + 'images/voice-charm-04.jpg',
      },
      points: [
        '会社全体の数字が見える',
        '経営判断に直接貢献',
        '数字を言語化するスキルが身につく',
        '専門資格取得の支援制度あり',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 50 },
        { label: 'チームワーク', value: 70 },
        { label: '現場重視', value: 40 },
        { label: '論理的思考', value: 95 },
        { label: 'コミュニケーション', value: 70 },
      ],
      description: '経理部門は、数字に強く、論理的な思考が得意な方に向いています。細かい作業も丁寧にこなせる忍耐力が求められます。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'M.H',
          name: '堀田 誠',
          year: '2020年入社',
          image: __BASE_PATH__ + 'images/senior-ka.jpg',
          comment: '財務会計で7年目。決算対応は大変ですが、正確な数字を届ける達成感が何よりのモチベーションです。',
        },
        {
          initials: 'K.M',
          name: '水谷 香織',
          year: '2023年入社',
          image: __BASE_PATH__ + 'images/senior-ny.jpg',
          comment: '管理会計で4年目。予算編成から業績分析まで、経営を数字で支える仕事にやりがいを感じます。',
        },
      ],
    },
  },
  {
    id: 'procurement',
    label: '調達',
    title: '調達',
    subtitle: '最適な部品を、最適な価格で、最適なタイミングで',
    heroImage: __BASE_PATH__ + 'images/fx-dept-procurement.jpg',
    flowSteps: ['調達', '生産管理', '品質統括', '生産技術'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: '購買',
          description: '生産に必要な原材料や部品の発注業務。コスト、品質、納期の3要素を最適化する交渉力が求められます。',
          image: __BASE_PATH__ + 'images/job-purchase.jpg',
        },
        {
          name: '資材管理',
          description: '部品在庫の管理と適正化。在庫コストの削減と生産ラインの部品供給を両立させる計画立案を担当します。',
          image: __BASE_PATH__ + 'images/job-material.jpg',
        },
        {
          name: 'サプライヤー管理',
          description: '取引先との関係構築と品質向上支援。新規サプライヤーの開拓から既存取引先の品質改善まで幅広く担当します。',
          image: __BASE_PATH__ + 'images/job-supplier.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '生産計画確認', description: '生産管理部門からの部品所要量の把握' },
        { label: '発注計画', description: '部品単位の発注タイミングと数量の計画' },
        { label: '見積・交渉', description: 'サプライヤーとの価格交渉と契約締結' },
        { label: '発注実行', description: 'システム発注と納期確認' },
        { label: '入荷管理', description: '納品部品の検収と品質確認' },
        { label: '支払管理', description: '検収済み分の請求書処理と支払手配' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・納期遅延確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: 'サプライヤー連絡・交渉', icon: 'ri-phone-line' },
        { time: '10:30', activity: '発注書作成・処理', icon: 'ri-file-list-3-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: '入荷部品検収', icon: 'ri-checkbox-multiple-line' },
        { time: '14:30', activity: '新規サプライヤー打ち合わせ', icon: 'ri-user-add-line' },
        { time: '16:00', activity: '在庫データ分析', icon: 'ri-bar-chart-box-line' },
        { time: '18:00', activity: '退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: '交渉で成果を出す達成感と、広い人脈',
        text: 'サプライヤーとの交渉で納得のいく条件を引き出せた時は最高に嬉しいですし、長期的なパートナーシップを築けるのもこの仕事の魅力です。',
        image: __BASE_PATH__ + 'images/voice-charm-05.jpg',
      },
      points: [
        '幅広い業界の人と関われる',
        '交渉で成果を出す達成感',
        'コスト削減の成果が数字で見える',
        'グローバルな取引の経験ができる',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 60 },
        { label: 'チームワーク', value: 75 },
        { label: '現場重視', value: 80 },
        { label: '論理的思考', value: 80 },
        { label: 'コミュニケーション', value: 95 },
      ],
      description: '調達部門は、コミュニケーションが得意で、交渉や調整に喜びを感じる方に向いています。コスト意識と戦略的思考が求められます。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'R.O',
          name: '岡島 亮',
          year: '2022年入社',
          image: __BASE_PATH__ + 'images/senior-hw.jpg',
          comment: '購買で5年目。サプライヤーとの信頼関係を築きながら、コスト削減に貢献しています。',
        },
        {
          initials: 'R.K',
          name: '近藤 莉子',
          year: '2025年入社',
          image: __BASE_PATH__ + 'images/senior-es.jpg',
          comment: '資材管理で2年目。在庫最適化の分析に携わり、数字から課題を見つける力が身についています。',
        },
      ],
    },
  },
  {
    id: 'quality',
    label: '品質統括',
    title: '品質統括',
    subtitle: '顧客に信頼される品質を、設計から出荷まで貫く',
    heroImage: __BASE_PATH__ + 'images/fx-dept-quality.jpg',
    flowSteps: ['品質統括', '生産技術', '調達', '生産管理'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: '品質保証',
          description: '製品全体の品質を保証する体制構築。市場品質情報の収集・分析と、再発防止対策の推進を担当します。',
          image: __BASE_PATH__ + 'images/job-qa.jpg',
        },
        {
          name: '品質管理',
          description: '生産工程内の品質管理。工程能力の把握と統計的品質管理（SQC）を活用した品質向上活動を推進します。',
          image: __BASE_PATH__ + 'images/fx-job-quality.jpg',
        },
        {
          name: '解析評価',
          description: '不良品の原因解析と評価試験。材料から完成品までの各段階で品質を科学的に評価・解析します。',
          image: __BASE_PATH__ + 'images/job-analysis.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '設計品質確認', description: '設計段階での品質リスク評価と指摘' },
        { label: '工程FMEA', description: '生産工程の潜在的品質問題の予防的活動' },
        { label: '受入検査', description: '入荷部品・材料の品質確認' },
        { label: '工程検査', description: '製造工程における中間品質の確認' },
        { label: '完成検査', description: '出荷前の製品最終品質確認' },
        { label: '市場品質対応', description: '顧客からの品質フィードバック対応' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・前日の品質データ確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: '生産ライン巡回・工程確認', icon: 'ri-walk-line' },
        { time: '10:00', activity: '品質会議・課題整理', icon: 'ri-team-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: '測定・データ収集', icon: 'ri-ruler-line' },
        { time: '14:30', activity: '不良解析・報告書作成', icon: 'ri-file-list-3-line' },
        { time: '16:00', activity: '改善会議・対策立案', icon: 'ri-lightbulb-line' },
        { time: '18:00', activity: '退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: '品質という「安心」を、社会に届ける責任感',
        text: '自動車部品の品質は安全に直結します。私たちの目が最終的な品質を守るという責任感が、この仕事のやりがいの源です。',
        image: __BASE_PATH__ + 'images/fx-voice-quality.jpg',
      },
      points: [
        '社会への安全貢献が実感できる',
        'データ分析の専門性が身につく',
        '問題解決の論理的思考が養われる',
        '工程全体の品質を俯瞰できる',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 85 },
        { label: 'チームワーク', value: 75 },
        { label: '現場重視', value: 90 },
        { label: '論理的思考', value: 90 },
        { label: 'コミュニケーション', value: 70 },
      ],
      description: '品質統括部門は、ものごとを科学的に考え、データで根拠を示すのが好きな方に向いています。細部までこだわる忍耐力が重要です。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'D.N',
          name: '野村 大樹',
          year: '2021年入社',
          image: __BASE_PATH__ + 'images/senior-sf.jpg',
          comment: '品質保証で6年目。顧客の安全に直結する仕事だからこそ、細部までこだわる姿勢を大切にしています。',
        },
        {
          initials: 'C.K',
          name: '川瀬 千夏',
          year: '2024年入社',
          image: __BASE_PATH__ + 'images/senior-mh.jpg',
          comment: '品質管理で3年目。統計的手法を使った工程管理に面白さを見出しています。',
        },
      ],
    },
  },
  {
    id: 'production-control',
    label: '生産管理',
    title: '生産管理',
    subtitle: '最適な計画で、効率的な生産を実現する',
    heroImage: __BASE_PATH__ + 'images/fx-dept-control.jpg',
    flowSteps: ['生産管理', '調達', '生産技術', '工機'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: '生産計画',
          description: '受注情報や在庫状況から最適な生産計画を立案。資材・設備・人員を総合的に考慮した計画立案が核心です。',
          image: __BASE_PATH__ + 'images/job-planning.jpg',
        },
        {
          name: '出荷管理',
          description: '顧客の納期要求に応える出荷スケジュール管理。物流との調整を含め、タイムリーな部品供給を実現します。',
          image: __BASE_PATH__ + 'images/job-shipping.jpg',
        },
        {
          name: '原価管理',
          description: '製造原価の管理と分析。生産効率の向上と原価低減を両立させる改善活動を推進します。',
          image: __BASE_PATH__ + 'images/job-cost.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '受注確認', description: '顧客からの受注情報の確認と集計' },
        { label: '需要予測', description: '過去データと市場動向から将来需要を予測' },
        { label: '生産計画立案', description: '設備能力と人員を考慮した計画作成' },
        { label: '資材所要計画', description: '生産計画に基づく部品発注計画の作成' },
        { label: '進捗管理', description: '日次の生産実績と計画の差異分析' },
        { label: '出荷調整', description: '完成品の出荷スケジュール調整と物流対応' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・前日生産実績確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: '朝礼・本日計画共有', icon: 'ri-team-line' },
        { time: '9:30', activity: '生産現場巡回・進捗確認', icon: 'ri-walk-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: '生産計画データ入力', icon: 'ri-computer-line' },
        { time: '14:30', activity: '部門間調整会議', icon: 'ri-chat-1-line' },
        { time: '16:00', activity: '明日以降の計画立案', icon: 'ri-calendar-line' },
        { time: '18:00', activity: '退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: '全体最適を追求する、工場の司令塔としての充実感',
        text: '生産計画が円滑に進み、無理なく効率的に製品が作られているのを見ると、計画者としての達成感を強く感じます。',
        image: __BASE_PATH__ + 'images/voice-charm-07.jpg',
      },
      points: [
        '工場全体の流れを俯瞰できる',
        '計画が実現した時の達成感',
        '数字感覚と現場感覚の両立',
        '効率化改善の提案が活かせる',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 65 },
        { label: 'チームワーク', value: 85 },
        { label: '現場重視', value: 85 },
        { label: '論理的思考', value: 90 },
        { label: 'コミュニケーション', value: 85 },
      ],
      description: '生産管理部門は、全体を俯瞰して最適な計画を立てるのが好きな方に向いています。論理的思考と調整力が両方必要です。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'S.Y',
          name: '横井 駿',
          year: '2022年入社',
          image: __BASE_PATH__ + 'images/senior-to.jpg',
          comment: '生産計画で5年目。全体最適を考える俯瞰的視点が、自分の大きな成長につながっています。',
        },
        {
          initials: 'M.H',
          name: '平野 美月',
          year: '2025年入社',
          image: __BASE_PATH__ + 'images/senior-yk.jpg',
          comment: '出荷管理で2年目。納期に間に合わせる調整は大変ですが、達成感が最高です。',
        },
      ],
    },
  },
  {
    id: 'corporate',
    label: 'コーポレートマネジメント',
    title: 'コーポレートマネジメント',
    subtitle: '会社の未来を、戦略と数字で描く',
    heroImage: __BASE_PATH__ + 'images/fx-dept-corporate.jpg',
    flowSteps: ['コーポレートマネジメント', '経理', '総務人事'],
    jobTypes: {
      title: '仕事内容（職種）',
      cards: [
        {
          name: '経営企画',
          description: '会社の中長期戦略の策定と事業計画の立案。経営陣の意思決定をサポートし、会社の未来を描きます。',
          image: __BASE_PATH__ + 'images/job-plan.jpg',
        },
        {
          name: '業務改革',
          description: '社内業務の効率化とデジタル化の推進。DX（デジタルトランスフォーメーション）を牽引し、働き方の変革を実現します。',
          image: __BASE_PATH__ + 'images/job-dx.jpg',
        },
        {
          name: 'IR・広報',
          description: '株主・投資家向けの情報発信と企業ブランディング。会社の価値を正しく伝え、ステークホルダーの信頼を獲得します。',
          image: __BASE_PATH__ + 'images/job-ir.jpg',
        },
      ],
    },
    process: {
      title: '仕事内容（業務・流れ）',
      steps: [
        { label: '環境分析', description: '業界動向や競合分析、社内データの収集・整理' },
        { label: '戦略立案', description: '経営会議への提案資料作成と議論' },
        { label: '事業計画', description: '年度事業計画の策定と各部門への展開' },
        { label: '進捗管理', description: '計画実績のモニタリングと偏差分析' },
        { label: '業務改革', description: '効率化案の立案とプロジェクト推進' },
        { label: '情報発信', description: '対内外の情報発信資料作成と対応' },
      ],
    },
    schedule: {
      title: '1日のスケジュール',
      items: [
        { time: '8:30', activity: '出社・業界ニュース確認', icon: 'ri-mail-line' },
        { time: '9:00', activity: '経営会議資料作成', icon: 'ri-file-list-3-line' },
        { time: '10:30', activity: '部門ヒアリング', icon: 'ri-chat-1-line' },
        { time: '12:00', activity: '昼食', icon: 'ri-restaurant-line' },
        { time: '13:00', activity: 'データ分析・レポート作成', icon: 'ri-bar-chart-box-line' },
        { time: '15:00', activity: '業務改革プロジェクト会議', icon: 'ri-team-line' },
        { time: '16:30', activity: 'プレゼン資料準備', icon: 'ri-presentation-line' },
        { time: '18:00', activity: '退社', icon: 'ri-home-line' },
      ],
    },
    charm: {
      title: '魅力',
      voice: {
        number: '01',
        title: '会社の未来を描く、経営の最前線で働く充実感',
        text: '自分の考えた戦略が会社の方向性に影響を与える可能性がある。そんなプレッシャーと充実感が、他では味わえない体験です。',
        image: __BASE_PATH__ + 'images/voice-charm-08.jpg',
      },
      points: [
        '経営陣の意思決定に近い位置で働ける',
        '会社全体の動きが俯瞰できる',
        '企画力とプレゼン力が磨かれる',
        '戦略が実現した時の達成感',
      ],
    },
    diagnosis: {
      title: '部署診断',
      chartPoints: [
        { label: '技術追求', value: 55 },
        { label: 'チームワーク', value: 80 },
        { label: '現場重視', value: 50 },
        { label: '論理的思考', value: 90 },
        { label: 'コミュニケーション', value: 90 },
      ],
      description: 'コーポレートマネジメントは、抽象的な課題を具体的な計画に落とし込む力と、幅広いステークホルダーを巻き込む力が必要です。',
    },
    seniors: {
      title: '先輩社員',
      members: [
        {
          initials: 'S.S',
          name: '榊原 修平',
          year: '2020年入社',
          image: __BASE_PATH__ + 'images/senior-kn.jpg',
          comment: '経営企画で7年目。会社の未来を数字と戦略で描く仕事に、日々刺激を受けています。',
        },
        {
          initials: 'S.A',
          name: '青山 詩織',
          year: '2023年入社',
          image: __BASE_PATH__ + 'images/senior-at.jpg',
          comment: 'IRで4年目。投資家の方々に会社の価値を伝える仕事に責任感と誇りを感じます。',
        },
      ],
    },
  },
];

export const departmentList = departments.map((d) => ({
  id: d.id,
  label: d.label,
}));