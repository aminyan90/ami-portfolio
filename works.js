/* =====================================================================
   WORKS LIST — edit this file to change works, images and text.
   See HOW-TO-EDIT.html for step-by-step instructions.

   Each work is one block between { and }, followed by a comma.
   - cat:      which tab it shows in: "web", "campaign", "character", "other"
   - img:      the small square picture in the Items screen
   - gallery:  pictures in the Inspect window, in order:
               ["image path", "English caption", "日本語キャプション"],
   - Text fields have English (en) and Japanese (ja).
     Leave a field as "" to hide it on the site.
   ===================================================================== */

var TABS = [
  { id: "all", en: "All", ja: "すべて" },
  { id: "web", en: "Web Design", ja: "Webデザイン" },
  { id: "campaign", en: "Advertising", ja: "広告デザイン" },
  { id: "character", en: "Character", ja: "キャラクター" },
  { id: "other", en: "Other Works", ja: "その他の作品" }
];

/* =====================================================================
   ORDER OF WORKS — change the order here.
   Works show in this order inside each tab (top = first).
   To move a work: cut its whole line and paste it where you want it.
   Use the English name exactly as written in "name" below.
   Every line ends with a comma (that's OK, even the last one).
   Works not listed here show at the end of their tab.
   ===================================================================== */
var ORDER = {
  web: [   // Web Design
    "Cookie Pocket",
    "Pulse Horizon",
    "Nikokyuu Dental Clinic",
    "Kuramae Kindergarten",
    "Cat Jump",
  ],
  campaign: [   // Advertising
    "Seria",
    "JR East",
    "Dr Pepper",
  ],
  character: [   // Character
    "Poki-kun",
    "Holly and Doby",
  ],
  other: [   // Other Works
    "To the Moon",
    "Chappy's Hand",
    "Gluttony",
    "Chronos",
    "Urameshi",
    "Logo Wall",
  ],
};

var PROJECTS = [

  /* ======================= WEB DESIGN ======================= */
  {   // Cookie Pocket
    cat: "web",
    img: "images/works/cookie-pocket/01-mockup-pc-mobile.jpg",
    name: { en: "Cookie Pocket", ja: "Cookie Pocket" },
    type: { en: "Website design for a fictional cookie shop", ja: "チョコクッキー専門店・架空のお店のWebサイト" },
    year: "",
    tools: [],
    hook: { en: "A chocolate cookie shop you'll want to keep in your pocket.", ja: "いつでもポケットにしのばせたくなる、チョコクッキー専門店。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "An information site for a chocolate cookie shop. It opens with the cookies, then tells the shop's story: the name comes from the founder's memory of carrying her grandmother's cookies to school in her pocket. A blueprint of the shop shows what makes the space special, and services and pricing come after that. Poki-kun, an original mascot, guides visitors through the site.", ja: "チョコクッキー専門店の情報サイトです。まずクッキーを見せ、そのあとにお店のストーリーを伝えます。店名は、創業者が祖母のクッキーをポケットに入れて学校へ持っていった思い出から生まれました。お店の見取り図で空間の魅力を紹介し、そのあとにサービスと料金を案内します。オリジナルマスコットのポキくんが、サイト全体を案内します。" },
    process: [],
    points: [
      { en: "Original mascot character: Poki-kun, the cookie who lives inside your pocket", ja: "オリジナルマスコット：ポケットの中に住むクッキー、ポキくん" },
      { en: "Popular cookies in a carousel, with the seasonal Sakura flavor featured on its own", ja: "人気クッキーはカルーセルで紹介し、季節限定のさくら味は単独で特集" },
      { en: "Poki-kun appears throughout as a guide, reading the story and pointing out features", ja: "ポキくんがサイト全体の案内役。ストーリーを読んだり、特徴を紹介したり" },
      { en: "Store blueprint: visitors tap Poki-kun on the floor plan to explore the shop", ja: "見取り図のポキくんをタップして、お店の中を探検" },
      { en: "Services shown as cards with “learn more” and “apply” buttons", ja: "サービスは「詳しく見る」「申し込む」ボタン付きのカードで紹介" },
      { en: "Cookie-themed user interface: warm browns and oranges carry the cozy, playful café feel", ja: "クッキーをモチーフにしたUI。温かいブラウンとオレンジで、居心地のよい楽しいカフェの雰囲気に" }
    ],
    result: { en: "", ja: "" },
    note: { en: "The “COOKIE POCKET” logo lettering was provided by my teacher as part of the assignment. The website design and the Poki-kun mascot are my own.", ja: "「COOKIE POCKET」のロゴ文字は課題で提供された素材です。Webデザインとマスコットのポキくんは自作です。" },
    gallery: [
      ["images/works/cookie-pocket/01-mockup-pc-mobile.jpg", "Mockup (PC & mobile)", "モックアップ（PC・スマホ）"],
      ["images/works/cookie-pocket/02-website-pc.jpg", "Website (PC)", "Webサイト（PC）"],
      ["images/works/cookie-pocket/03-website-mobile.jpg", "Website (mobile)", "Webサイト（スマホ）"],
      ["images/works/cookie-pocket/04-menu.jpg", "Menu", "メニュー"],
      ["images/works/cookie-pocket/05-price-list-pc.jpg", "Price list (PC)", "価格表（PC）"],
      ["images/works/cookie-pocket/06-price-list-mobile.jpg", "Price list (mobile)", "価格表（スマホ）"]
    ]
  },
  {   // Pulse Horizon
    cat: "web",
    img: "images/works/pulse-horizon/01-mockup-pc-mobile.jpg",
    name: { en: "Pulse Horizon", ja: "Pulse Horizon" },
    type: { en: "Website design for a fictional electronic music festival", ja: "架空の電子音楽フェスのWebサイト" },
    year: "",
    tools: [],
    hook: { en: "\"Experience Tomorrow's Sound Today.\"", ja: "「Experience Tomorrow's Sound Today.」" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "A ticket and information site for a 3-day electronic music festival. The artist lineup comes first. The three ticket types (1-day, 3-day and VIP) and the festival's features are laid out so they're easy to compare at a glance. The futuristic cyberpunk style comes from the festival's electronica sound and its tagline, \"Experience Tomorrow's Sound Today.\"", ja: "3日間開催の電子音楽フェスの、チケット・情報サイトです。アーティストのラインナップを最初に見せ、3種類のチケット（1日券・3日券・VIP）とフェスの特徴を、ひと目で比べやすいように配置しました。近未来的なサイバーパンクのデザインは、フェスのエレクトロニカサウンドと、キャッチコピー「Experience Tomorrow's Sound Today」から生まれています。" },
    process: [],
    points: [
      { en: "A countdown to opening day sits in the hero, next to the dates and venue", ja: "ヒーローに開催までのカウントダウンと日程・会場" },
      { en: "\"Buy tickets\" is the first button visitors see", ja: "最初に目に入るボタンは「チケット購入」" },
      { en: "Lineup carousel with links to each artist's official site and socials", ja: "ラインナップはカルーセルで、各アーティストの公式サイト・SNSへリンク" },
      { en: "The three ticket types sit side by side, with the VIP pass centered and enlarged", ja: "3種類のチケットを並べ、VIPを中央に大きく配置" },
      { en: "Festival features shown as an icon row with short captions", ja: "フェスの特徴をアイコンと短い説明で紹介" },
      { en: "Graffiti lettering and neon colors carry the cyberpunk style", ja: "グラフィティ文字とネオンカラーでサイバーパンクの世界観を表現" }
    ],
    result: { en: "", ja: "" },
    gallery: [
      ["images/works/pulse-horizon/01-mockup-pc-mobile.jpg", "Mockup (PC & mobile)", "モックアップ（PC・スマホ）"],
      ["images/works/pulse-horizon/02-website-pc.jpg", "Website (PC)", "Webサイト（PC）"],
      ["images/works/pulse-horizon/03-website-mobile.jpg", "Website (mobile)", "Webサイト（スマホ）"]
    ]
  },
  {   // Nikokyuu Dental Clinic
    cat: "web",
    img: "images/works/nikokyu-dental/01-mockup-pc-mobile.jpg",
    name: { en: "Nikokyuu Dental Clinic", ja: "ニコきゅう歯科" },
    type: { en: "Website design for a fictional dental clinic", ja: "架空の歯科医院のWebサイト" },
    year: "",
    tools: ["Illustrator","Adobe XD"],
    hook: { en: "A dental clinic site that makes waiting feel like a cat café.", ja: "待ち時間が猫カフェのように楽しくなる歯科医院サイト。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "Patients who feel anxious about going to the dentist", ja: "通院に不安を感じる患者" },
    goal: { en: "", ja: "" },
    concept: { en: "A website for a fictional dental clinic, aimed at patients who feel anxious about visiting the dentist. The concept is reducing stress during waiting time. A cat café–inspired waiting area, a game room and a kids' space communicate comfort and reassurance at a glance.", ja: "歯医者に行くのが不安な患者さんに向けた、架空の歯科医院のWebサイトです。コンセプトは「待ち時間のストレスを減らす」こと。猫カフェのような待合室、ゲームルーム、キッズスペースで、ひと目で安心感とくつろぎが伝わるようにしました。" },
    process: [],
    points: [
      { en: "Facilities carousel: cat lounge, game room, kids’ area, spa-like treatment rooms", ja: "設備カルーセル：猫ラウンジ、ゲームルーム、キッズスペース、スパのような診療室" },
      { en: "A friendly cat mascot in soft colors sets a calm, welcoming tone for anxious patients", ja: "やさしい色の猫マスコットで、不安な患者さんにも落ち着いた歓迎の雰囲気を" },
      { en: "The mascot is built into an AI chat (ニクルChat), joining branding and usability", ja: "マスコットをAIチャット（ニクルChat）に組み込み、ブランディングと使いやすさを両立" },
      { en: "Rounded typeface to soften the usual stiffness of medical sites", ja: "丸みのある書体で、医療サイトらしい堅さをやわらげる" },
      { en: "Menu, booking, phone and search always visible", ja: "メニュー・予約・電話・検索を常に表示" },
      { en: "Earth tones and greens for a calm, spa-like atmosphere", ja: "アースカラーとグリーンで、落ち着いたスパのような雰囲気に" }
    ],
    result: { en: "", ja: "" },
    note: { en: "Some visuals use AI-generated images (hero, backgrounds, facility and service images).", ja: "一部のビジュアルにAI生成画像を使用しています（ヒーロー、背景、設備・サービス画像）。" },
    gallery: [
      ["images/works/nikokyu-dental/01-mockup-pc-mobile.jpg", "Mockup (PC & mobile)", "モックアップ（PC・スマホ）"],
      ["images/works/nikokyu-dental/02-website-style.jpg", "Website style", "Webサイトスタイル"],
      ["images/works/nikokyu-dental/03-top-page.jpg", "Top page", "トップページ"],
      ["images/works/nikokyu-dental/04-about-page.jpg", "About page", "当院について"],
      ["images/works/nikokyu-dental/05-services-page.jpg", "Services page", "診療科目"],
      ["images/works/nikokyu-dental/06-ai-chat-bot-nikuru-chat.jpg", "AI chat bot (Nikuru Chat)", "AIチャットボット（ニクルChat）"],
      ["images/works/nikokyu-dental/07-menu.jpg", "Menu", "メニュー"],
      ["images/works/nikokyu-dental/08-mobile-top.jpg", "Mobile: top", "スマホ：トップ"],
      ["images/works/nikokyu-dental/09-mobile-about.jpg", "Mobile: about", "スマホ：当院について"],
      ["images/works/nikokyu-dental/10-mobile-services.jpg", "Mobile: services", "スマホ：診療科目"],
      ["images/works/nikokyu-dental/11-mobile-menu.jpg", "Mobile menu", "スマホメニュー"]
    ]
  },
  {   // Kuramae Kindergarten
    cat: "web",
    img: "images/works/kuramae-kindergarten/01-mockup-pc-mobile.jpg",
    name: { en: "Kuramae Kindergarten", ja: "蔵前幼稚園" },
    type: { en: "Website redesign", ja: "Webサイトリデザイン" },
    year: "",
    tools: ["Illustrator","Adobe XD"],
    hook: { en: "A warmer, friendlier redesign of a kindergarten website.", ja: "幼稚園サイトを、温かく親しみやすくリデザイン。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "Parents looking for a kindergarten", ja: "幼稚園を探している保護者" },
    goal: { en: "", ja: "" },
    concept: { en: "A redesign of a kindergarten website. The original site presented information clearly but didn't convey the warmth and friendliness expected of a kindergarten. The redesign creates a cute, approachable impression while improving clarity and usability for parents, so comfort and warmth come across from the first moment.", ja: "幼稚園のWebサイトのリデザインです。元のサイトは情報がわかりやすい一方で、幼稚園らしい温かさや親しみやすさが伝わりにくいものでした。リデザインでは、かわいく親しみやすい印象をつくりながら、保護者にとってのわかりやすさと使いやすさも高めました。最初に見た瞬間から、安心感と温かさが伝わるサイトを目指しました。" },
    process: [],
    points: [
      { en: "Red, the kindergarten’s logo color, kept as the theme color for brand continuity", ja: "ロゴの赤をテーマカラーにして、ブランドの一貫性を保つ" },
      { en: "Logo’s white bird and red kept, with the shape simplified into a hand-drawn style", ja: "ロゴの白い鳥と赤を残し、手描き風にシンプル化" },
      { en: "Photos of smiling children and teachers show daily life at the school", ja: "笑顔の子どもと先生の写真で、園の日常を伝える" },
      { en: "This month’s events on the top page, and a yearly schedule sorted by month", ja: "トップページに今月の行事、年間行事は月ごとに整理" },
      { en: "Long text broken into short, labeled blocks that are easy to scan", ja: "長い文章は見出し付きの短いブロックに分けて、読みやすく" },
      { en: "Friendly illustrated icons, used the same way on desktop and mobile", ja: "親しみやすいイラストのアイコンを、PCとスマホで共通して使用" }
    ],
    result: { en: "", ja: "" },
    note: { en: "Photos are provided materials.", ja: "写真は提供された素材を使用しています。" },
    gallery: [
      ["images/works/kuramae-kindergarten/01-mockup-pc-mobile.jpg", "Mockup (PC & mobile)", "モックアップ（PC・スマホ）"],
      ["images/works/kuramae-kindergarten/02-top-page.jpg", "Top page", "トップページ"],
      ["images/works/kuramae-kindergarten/03-about-page.jpg", "About page", "園のこと"],
      ["images/works/kuramae-kindergarten/04-events-page.jpg", "Events page", "行事"],
      ["images/works/kuramae-kindergarten/05-mobile-menu.jpg", "Mobile menu", "スマホメニュー"],
      ["images/works/kuramae-kindergarten/06-mobile-top.jpg", "Mobile: top", "スマホ：トップ"],
      ["images/works/kuramae-kindergarten/07-mobile-about.jpg", "Mobile: about", "スマホ：園のこと"],
      ["images/works/kuramae-kindergarten/08-mobile-events.jpg", "Mobile: events", "スマホ：行事"],
      ["images/works/kuramae-kindergarten/09-before-the-original-site.jpg", "Before: the original site", "Before：元のサイト"]
    ]
  },
  {   // Cat Jump
    cat: "web",
    play: true,   // shows the "Play the game" button
    img: "images/works/cat-jump/01-mockup-gameplay.jpg",
    name: { en: "Cat Jump", ja: "ねこカフェ・クライム" },
    type: { en: "Web game built with AI", ja: "AIでつくったWebゲーム" },
    year: "",
    tools: ["HTML","CSS","JavaScript","AI coding"],
    hook: { en: "Escape the clingy café customers — climb as high as you can!", ja: "撫でたがるお客さんから逃げて、どこまでも高く！" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "A class project with one rule: use AI to build a web app. The idea had to be my own. Mine is a cozy mini-game where a cat who just started working at a café climbs as high as it can to escape customers who keep trying to pet it. It's made for me and friends who like cute games.", ja: "「AIを使ってWebアプリをつくる」という授業の課題です。条件は、アイデアは自分で考えること。私が考えたのは、カフェで働きはじめたばかりの猫が、なでようとしてくるお客さんから逃げるために、できるだけ高く登っていく癒やし系ミニゲームです。自分や、かわいいゲームが好きな友だちに向けてつくりました。" },
    process: [
      { en: "I came up with the idea and planned the screens and features myself", ja: "アイデア、画面、機能は自分で考えて計画" },
      { en: "I built the code with AI, repeating: ask, get code, run it, ask for fixes", ja: "コードはAIと一緒に作成。依頼→コード→実行→修正依頼をくり返す" },
      { en: "Partway through, I changed the theme from a slime cat on floating platforms to a cat café", ja: "途中で、浮かぶ足場のスライム猫から、猫カフェのテーマに変更" },
      { en: "I kept refining details, like glowing coins and cat sounds", ja: "光るコインや猫の鳴き声など、細かい部分を磨き続けた" }
    ],
    points: [],
    result: { en: "", ja: "" },
    gallery: [
      ["images/works/cat-jump/01-mockup-gameplay.jpg", "Mockup: gameplay", "モックアップ：プレイ画面"],
      ["images/works/cat-jump/02-start-screen.jpg", "Start screen", "スタート画面"],
      ["images/works/cat-jump/03-how-to-play.jpg", "How to play", "遊び方"],
      ["images/works/cat-jump/04-gameplay.jpg", "Gameplay", "プレイ画面"],
      ["images/works/cat-jump/05-game-over.jpg", "Game over", "ゲームオーバー"]
    ]
  },

  /* ======================= ADVERTISING DESIGN ======================= */
  {   // Seria
    cat: "campaign",
    img: "images/works/seria/01-chocolate.jpg",
    name: { en: "Seria", ja: "Seria" },
    type: { en: "Newspaper ad series, 3 pieces", ja: "新聞広告シリーズ・3点" },
    year: "",
    tools: ["Photoshop","Illustrator"],
    hook: { en: "\"贈るのは心だ\" (What you give is your heart.)", ja: "「贈るのは心だ」" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "A newspaper ad series on the theme of gift items. Each piece explores the true meaning of gift-giving through a handmade creation. Rather than price or perfection, the series highlights how time and intention create value, with Seria as the brand that quietly supports these meaningful moments.", ja: "「ギフト」をテーマにした新聞広告シリーズです。それぞれの作品で、手作りの品を通して「贈ること」の本当の意味を表現しました。価格や完璧さではなく、かけた時間と気持ちこそが価値になる。そんな大切な瞬間を、セリアがそっと支えるブランドとして描いています。" },
    process: [],
    points: [
      { en: "Every piece is handmade from Seria products, so the value lies in effort and feeling, not price", ja: "すべてセリアの商品で手作り。価値は価格ではなく、手間と気持ち" },
      { en: "Catchphrase 贈るのは心だ: short, memorable and sincere", ja: "キャッチコピー「贈るのは心だ」：短く、覚えやすく、誠実に" },
      { en: "White background expresses the purity of the gift and lets the work stand out", ja: "白い背景で贈り物の純粋さを表し、作品を引き立てる" },
      { en: "Body copy written in a haiku-like rhythm that leads naturally to Seria", ja: "ボディコピーは俳句のようなリズムで、自然にセリアへつなげる" }
    ],
    result: { en: "", ja: "" },
    more: [   // extra sections in Inspect: a title, then small headings with text
      { title: { en: "THE ADS", ja: "広告の内容" },
        items: [
          { h: { en: "Ad 1: Chocolate · Love (想い)", ja: "広告1：チョコレート・想い" }, copy: { en: "Your feelings are already enough.\nAll you need now are the materials to give them shape.\nThe chocolate, the mold, the wrapping paper.\nThe warmth of the time you spent mixing and shaping it will always come through.\nLet Seria help give shape to your heart.\nWhat you give is your heart.", ja: "あなたの想いは、もう十分。\nあとは、かたちにする材料だけ。\nチョコも、型も、包み紙も。\n混ぜて、形づくった時間のぬくもりは、必ず伝わる。\nあなたの心を、セリアが形にするお手伝いを。\n贈るのは心だ。" }, t: { en: "Love (想い) as the feeling. The verbs “mixing and shaping” follow the real steps of making chocolate, so readers can picture themselves doing it.", ja: "テーマの気持ちは「想い」。「混ぜて、形づくった」という言葉は実際のチョコづくりの工程に沿っていて、読む人が自分でつくる姿を想像できます。" } },
          { h: { en: "Ad 2: Paper flowers · Gratitude (感謝)", ja: "広告2：ペーパーフラワー・感謝" }, copy: { en: "Your gratitude is already enough.\nWhy not let paper carry the rest?\nThe paper, the glue, the scissors.\nThe warmth of the time you spent cutting and folding will always come through.\nLet Seria help give shape to your heart.\nWhat you give is your heart.", ja: "あなたの感謝は、もう十分。\nその続きを、紙に託してみませんか。\n紙も、のりも、はさみも。\n切って、折った時間のぬくもりは、必ず伝わる。\nあなたの心を、セリアが形にするお手伝いを。\n贈るのは心だ。" }, t: { en: "Gratitude (感謝) as the feeling. This is the only ad that ends its second line as an invitation (みませんか), gently suggesting paper flowers as a way to say thank you when words aren’t enough.", ja: "テーマの気持ちは「感謝」。2行目を「〜みませんか」という誘いで終えるのは、この広告だけです。言葉だけでは伝えきれない「ありがとう」を、ペーパーフラワーで伝えることをやさしく提案しています。" } },
          { h: { en: "Ad 3: Crochet · Memories (思い出)", ja: "広告3：あみぐるみ・思い出" }, copy: { en: "Your memories are already enough.\nSeria supports every stitch.\nThe yarn, the stuffing, the crochet hook.\nEvery knot, and the warmth of the time spent crocheting, will always come through.\nLet Seria help give shape to your heart.\nWhat you give is your heart.", ja: "あなたの思い出は、もう十分。\nその一目を、セリアが支えます。\n毛糸も、中綿も、かぎ針も。\n結び目も、編んだ時間のぬくもりは、必ず伝わる。\nあなたの心を、セリアが形にするお手伝いを。\n贈るのは心だ。" }, t: { en: "Memories (思い出) as the feeling. 一目 (a single stitch) is a crochet term, so the copy speaks the language of the craft and shows Seria supporting every small step.", ja: "テーマの気持ちは「思い出」。「一目」はかぎ針編みの言葉です。手芸の言葉で語りかけ、小さな一歩一歩をセリアが支える姿を表しています。" } },
          { h: { en: "Catchphrase: 贈るのは心だ", ja: "キャッチコピー：贈るのは心だ" }, t: { en: "“What you give is your heart.” 心だ is set larger than the rest to put the emphasis on the heart: you give because you care, and that feeling is the most sincere gift of all. 心 is the only part in red, with a heart shape worked into the character, linking it to the heart in each photo.", ja: "「心だ」をほかの文字より大きく組み、「心」を強調しました。相手を想うから贈る。その気持ちこそ、いちばん誠実な贈り物です。赤にしたのは「心」の文字だけで、文字の中にハートの形を入れ、それぞれの写真のハートとつなげています。" } }
        ] }
    ],
    gallery: [
      ["images/works/seria/01-chocolate.jpg", "Ad 1: chocolate", "広告1：チョコレート"],
      ["images/works/seria/02-paper-flowers.jpg", "Ad 2: paper flowers", "広告2：ペーパーフラワー"],
      ["images/works/seria/03-crochet.jpg", "Ad 3: crochet", "広告3：あみぐるみ"],
      ["images/works/seria/04-handmade-chocolate-gift.jpg", "Handmade chocolate gift", "手作りチョコのギフト"],
      ["images/works/seria/05-handmade-paper-flower-bouque.jpg", "Handmade paper flower bouquet", "手作りペーパーフラワーの花束"],
      ["images/works/seria/06-handmade-crochet-bunny.jpg", "Handmade crochet bunny", "手作りのあみぐるみ"],
      ["images/works/seria/07-catchphrase.jpg", "Catchphrase", "キャッチコピー"]
    ]
  },
  {   // JR East
    cat: "campaign",
    img: "images/works/jr-east/01-in-the-station.jpg",
    name: { en: "JR East", ja: "JR東日本" },
    type: { en: "Station poster series featuring Ukima Park (浮間公園), 4 pieces", ja: "浮間公園を紹介する駅貼りポスター・4点" },
    year: "",
    tools: ["Photoshop","Illustrator"],
    hook: { en: "Travel as an extension of everyday life.", ja: "日常の延長としての旅。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "Photography, photo editing, design", ja: "撮影・写真加工・デザイン" },
    target: { en: "Local people and visitors from abroad", ja: "地元の人と海外からの観光客" },
    goal: { en: "", ja: "" },
    concept: { en: "A tourism poster series for JR East, starting from the station and featuring Ukima Park. The concept is \"travel as an extension of everyday life.\" The series follows the four seasons and different times of day, presenting the park as a familiar, approachable place. Connecting it to everyday memories and scenery evokes nostalgia and makes people want to visit.", ja: "駅を起点に浮間公園を紹介する、JR東日本の観光ポスターシリーズです。コンセプトは「日常の延長にある旅」。四季と時間帯の移り変わりを追いながら、公園を身近で親しみやすい場所として表現しました。日常の思い出や風景とつなげることで懐かしさを呼び起こし、「行ってみたい」と思える広告を目指しました。" },
    process: [],
    points: [
      { en: "Photos taken at Ukima Park, edited and cropped in Photoshop to bring out the park's charm", ja: "浮間公園で撮影した写真を、Photoshopで加工・トリミング" },
      { en: "Each catchphrase captures a seasonal activity and a different time of day", ja: "キャッチコピーで季節の過ごし方と時間帯を表現" },
      { en: "Playful lettering in both Japanese and English, for locals and visitors from abroad", ja: "日本語と英語の遊び心あるロゴタイプで、地元の人にも海外の人にも" },
      { en: "A mini map with the station name so interested people can find their way there", ja: "駅名入りのミニマップで、行き方がすぐわかる" }
    ],
    result: { en: "", ja: "" },
    more: [   // extra sections in Inspect: a title, then small headings with text
      { title: { en: "THE POSTERS", ja: "ポスターの内容" },
        intro: { en: "Each poster pairs a season with a time of day, so together they follow one day, from morning to night.", ja: "それぞれのポスターで季節と時間帯を組み合わせ、4枚で朝から夜までの1日をたどります。" },
        items: [
          { h: { en: "Spring · Morning", ja: "春・朝" }, copy: { en: "“Walking on beneath the delicate cherry blossoms”\n可憐な桜の下を歩いていく", ja: "「可憐な桜の下を歩いていく」" }, t: { en: "Early morning, at the start of the day. Riding a bicycle or walking to school with friends, under the cherry blossoms. Spring is about setting out, and the poster captures the fresh, hopeful feeling of an everyday commute that suddenly feels special.", ja: "一日が始まる早朝。桜の下を自転車で走ったり、友だちと歩いて登校したり。春は「出発」の季節です。いつもの通学路がふと特別に感じられる、新鮮で希望に満ちた気持ちを表現しました。" } },
          { h: { en: "Summer · Noon", ja: "夏・昼" }, copy: { en: "“By the cool waterside, your heart feels clear again”\n涼やかな水辺で心がすっきりする", ja: "「涼やかな水辺で心がすっきりする」" }, t: { en: "Lunchtime under the summer sun. Sitting by the water with friends, sharing bento and laughing together. The cool waterside brings a break from the heat, and the poster captures the carefree fun of a summer picnic.", ja: "夏の日差しの下のランチタイム。友だちと水辺に座り、お弁当を分け合って笑い合う。涼しい水辺で暑さを忘れる、夏のピクニックの気ままな楽しさを表現しました。" } },
          { h: { en: "Autumn · Evening", ja: "秋・夕方" }, copy: { en: "“Savoring a sweet, warm moment”\n甘く温かなひとときを味わう", ja: "「甘く温かなひとときを味わう」" }, t: { en: "The way home in the evening. Dropping by a café with friends after school to talk about the day over coffee, or a worker unwinding after a long day. Autumn is about warm moments that reward the day’s effort.", ja: "夕方の帰り道。放課後に友だちとカフェに寄り、コーヒーを飲みながら一日のことを話す。長い一日を終えた人が、ほっとひと息つく。秋は、一日のがんばりをねぎらう温かな時間です。" } },
          { h: { en: "Winter · Night", ja: "冬・夜" }, copy: { en: "“Settling into a gentle, peaceful calm”\n穏やかなやすらぎにくつろぐ", ja: "「穏やかなやすらぎにくつろぐ」" }, t: { en: "A quiet winter night. Resting the mind and relaxing with family, wrapped in calm. The poster shows the park as a peaceful place to slow down and end the day, close to home.", ja: "静かな冬の夜。家族とくつろぎ、穏やかな時間に包まれて心を休める。家の近くで、一日をゆっくり終えられる安らぎの場所として公園を描きました。" } },
          { h: { en: "Lettering", ja: "ロゴタイプ" }, t: { en: "Lettering built from simple shapes with Pathfinder, with “UKIMA PARK” set vertically alongside.", ja: "パスファインダーでシンプルな図形を組み合わせて文字をつくり、「UKIMA PARK」を縦に添えました。" } },
          { h: { en: "Map", ja: "マップ" }, t: { en: "A simple route from JR 浮間舟渡駅 to the park entrance, on a semi-transparent panel.", ja: "JR浮間舟渡駅から公園の入口までのシンプルな道順を、半透明のパネルにのせました。" } }
        ] }
    ],
    gallery: [
      ["images/works/jr-east/01-in-the-station.jpg", "In the station", "駅での掲示イメージ"],
      ["images/works/jr-east/02-spring-morning.jpg", "Spring: morning", "春：朝"],
      ["images/works/jr-east/03-summer-noon.jpg", "Summer: noon", "夏：昼"],
      ["images/works/jr-east/04-autumn-evening.jpg", "Autumn: evening", "秋：夕方"],
      ["images/works/jr-east/05-winter-night.jpg", "Winter: night", "冬：夜"],
      ["images/works/jr-east/06-lettering.jpg", "Lettering", "ロゴタイプ"],
      ["images/works/jr-east/07-mini-map-from-the-station.jpg", "Mini map from the station", "駅からのミニマップ"]
    ]
  },
  {   // Dr Pepper
    cat: "campaign",
    img: "images/works/dr-pepper/01-magazine-spread.jpg",
    name: { en: "Dr Pepper", ja: "Dr Pepper" },
    type: { en: "Magazine ad", ja: "雑誌広告" },
    year: "",
    tools: ["Photoshop","Illustrator"],
    hook: { en: "“Normal is boring!”", ja: "「普通じゃつまらない！」" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "Young people who enjoy being different", ja: "人と違うことを楽しむ若者" },
    goal: { en: "", ja: "" },
    concept: { en: "A magazine ad for Dr Pepper. In Japan it isn’t for everyone, but its fans are so dedicated that they’ve mapped every vending machine and store that sells it. Instead of trying to please everyone, the ad leans into what makes it different, with the theme “Normal is boring.” The characters wear the bold street fashion seen in Shibuya, a melting pot of open-minded people who aren’t afraid to be themselves, presenting Dr Pepper as a drink for people who enjoy standing out.", ja: "ドクターペッパーの雑誌広告です。日本では好みが分かれる飲み物ですが、販売している自販機や店舗を地図にまとめるほど熱心なファンがいます。万人受けを狙うのではなく、その個性に寄り添い、テーマを「普通じゃつまらない！」にしました。キャラクターには、自分らしさを恐れず表現する人が集まる渋谷のストリートファッションを取り入れ、人と違うことを楽しむ人のための飲み物として表現しています。" },
    process: [],
    points: [
      { en: "The catchphrase 普通じゃつまらない！ (“Normal is boring!”) states the theme in one line", ja: "キャッチコピー「普通じゃつまらない！」で、テーマを一言で伝える" },
      { en: "The characters’ poses link together to form the letters “DP”", ja: "キャラクターのポーズがつながり、「DP」の文字になる" },
      { en: "Deliberately odd, unnatural poses break away from the polished look of a “normal” ad", ja: "あえて少し不自然なポーズで、整った「普通の広告」から外す" },
      { en: "Each character wears a different style of Shibuya street fashion, such as gyaru and gothic lolita", ja: "ギャルやゴスロリなど、キャラクターごとに違う渋谷のストリートファッション" },
      { en: "Vivid colors and a neon glow on a black background give a bold, club-like mood for a young audience", ja: "黒い背景にビビッドな色とネオンの光で、若い世代に響くクラブのような大胆な雰囲気に" }
    ],
    result: { en: "", ja: "" },
    more: [   // extra sections in Inspect: a title, then small headings with text
      { title: { en: "DETAILS", ja: "詳細" },
        items: [
          { h: { en: "Characters", ja: "キャラクター" }, t: { en: "Original illustrations of seven characters whose poses link together to form the letters “D” and “P.” The letters read as a logo from a distance and as individual characters up close. Their fashion references Shibuya street styles like gyaru, gothic lolita and punk, and every character has a different look and attitude, showing the many kinds of people Dr Pepper speaks to. The poses are deliberately bold and a little strange.", ja: "7人のキャラクターをオリジナルで描き、ポーズをつなげて「D」と「P」の文字にしました。遠くから見るとロゴに、近くで見ると一人ひとりのキャラクターに見えます。ファッションはギャル、ゴスロリ、パンクなど渋谷のストリートスタイルを参考にし、全員の見た目と雰囲気を変えることで、ドクターペッパーが語りかける多様な人たちを表しました。ポーズはあえて大胆で、少し奇妙にしています。" } },
          { h: { en: "Catchphrase", ja: "キャッチコピー" }, t: { en: "“Normal is boring!” Short, casual and spoken like something a friend would say, matching the young, rebellious mood of the ad. It runs across the top in bold, playful lettering, so it’s the first thing readers see.", ja: "「普通じゃつまらない！」は、友だちが言うような短くくだけた言葉で、若く反抗的な広告の雰囲気に合わせました。遊び心のある太い文字で上部に大きく入れ、最初に目に入るようにしています。" } },
          { h: { en: "Product", ja: "商品" }, t: { en: "The can and bottle sit on the right with a pink neon glow, matching the neon “DP” behind the characters and the night-out mood of Shibuya. Placing them beside the characters connects the drink to the people who enjoy it.", ja: "缶とボトルは右側に置き、ピンクのネオンの光をまとわせました。キャラクターの後ろのネオン「DP」や、渋谷の夜の雰囲気とそろえています。キャラクターの横に並べることで、飲み物とそれを楽しむ人たちをつなげています。" } }
        ] }
    ],
    gallery: [
      ["images/works/dr-pepper/01-magazine-spread.jpg", "Magazine spread", "雑誌見開き"],
      ["images/works/dr-pepper/02-final-design.jpg", "Final ad", "完成広告"],
      ["images/works/dr-pepper/03-characters-forming-d.jpg", "Characters forming \"D\"", "「D」を作るキャラクター"],
      ["images/works/dr-pepper/04-characters-forming-p.jpg", "Characters forming \"P\"", "「P」を作るキャラクター"],
      ["images/works/dr-pepper/05-product-with-neon-glow.jpg", "Product with neon glow", "ネオンをまとった商品"],
      ["images/works/dr-pepper/06-catchphrase.jpg", "Catchphrase", "キャッチコピー"]
    ]
  },

  /* ======================= CHARACTER DESIGN ======================= */
  {   // Poki-kun
    cat: "character",
    img: "images/works/poki-kun/01-expressions.jpg",
    name: { en: "Poki-kun", ja: "ポキくん" },
    type: { en: "Mascot for Cookie Pocket", ja: "Cookie Pocketのマスコット" },
    year: "",
    tools: ["Illustrator"],
    hook: { en: "The cookie-in-a-pocket mascot of Cookie Pocket.", ja: "ポケットに入ったクッキー。Cookie Pocketのマスコット。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "Poki-kun is the mascot of Cookie Pocket, a chocolate cookie shop, and guides visitors and customers through the shop's website. He is a cookie tucked into a pocket, a direct take on the shop's name and its story of carrying cookies in your pocket.", ja: "ポキくんは、チョコクッキー専門店「Cookie Pocket」のマスコットで、お店のWebサイトで訪問者やお客さんを案内します。ポケットに入ったクッキーという姿は、店名と「クッキーをポケットに入れて持ち歩く」というお店のストーリーを、そのまま形にしたものです。" },
    process: [],
    points: [
      { en: "A bitten cookie peeking out of a pocket, so the character is the shop's name", ja: "ポケットからのぞく、かじったクッキー。キャラクターそのものが店名" },
      { en: "A set of face parts combines into many expressions", ja: "顔のパーツを組み合わせて、たくさんの表情をつくれる" },
      { en: "Props match his role on the site, like reading the shop's story or taking photos", ja: "お店のストーリーを読む、写真を撮るなど、サイトでの役割に合わせた小物" },
      { en: "Warm cookie browns and a denim-blue pocket carry the café's cozy feel", ja: "クッキーの温かいブラウンとデニムブルーのポケットで、カフェの居心地のよさを" }
    ],
    result: { en: "", ja: "" },
    note: { en: "The “COOKIE POCKET” lettering was provided by my teacher as part of the assignment. The character design is my own.", ja: "「COOKIE POCKET」のロゴ文字は課題で提供された素材です。キャラクターデザインは自作です。" },
    gallery: [
      ["images/works/poki-kun/01-expressions.jpg", "Expressions", "表情"],
      ["images/works/poki-kun/02-character-variations.jpg", "Seasonal variations: spring, summer, autumn, winter", "季節のバリエーション：春・夏・秋・冬"],
      ["images/works/poki-kun/03-merch-tote-bag.jpg", "Merch: tote bag", "グッズ：トートバッグ"],
      ["images/works/poki-kun/04-merch-t-shirt.jpg", "Merch: T-shirt", "グッズ：Tシャツ"],
      ["images/works/poki-kun/05-merch-zip-pouch.jpg", "Merch: zip pouch", "グッズ：ポーチ"],
      ["images/works/poki-kun/06-merch-mug.jpg", "Merch: mug", "グッズ：マグカップ"],
      ["images/works/poki-kun/12-face-parts.jpg", "Face parts", "顔のパーツ"]
    ]
  },
  {   // Holly and Doby
    cat: "character",
    img: "images/works/holly-and-doby/01-main-visual.jpg",
    name: { en: "Holly and Doby", ja: "Holly and Doby" },
    type: { en: "Original Christmas characters", ja: "オリジナルのクリスマスキャラクター" },
    year: "",
    tools: ["InDesign","Photoshop","Illustrator"],
    hook: { en: "Two Christmas guardians tied by a red ribbon.", ja: "赤いリボンでつながる、クリスマスの守り手。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "Original characters based on a seasonal theme. The concept, \"protection through connection,\" tells the story of two characters who share a common purpose and gradually build a bond. Holly is protective and nurturing, while Doby is curious and driven by a sense of mission. Together they show that meaningful places are protected through love and connection.", ja: "季節をテーマにしたオリジナルキャラクターです。コンセプトは「つながりが守る力になる」。同じ目的を持つ2人が、少しずつ絆を深めていく物語を描いています。ホリーは守ることと育むことを大切にし、ドービーは好奇心が強く、使命感をもって行動します。大切な場所は、愛とつながりによって守られる。そのことを2人の姿で表現しました。" },
    process: [],
    points: [
      { en: "Holly leaves symbolize protection and safety, the core of the concept", ja: "ヒイラギの葉は、コンセプトの核である「守り」と「安全」の象徴" },
      { en: "A red ribbon represents the bond between the two characters", ja: "赤いリボンは、2人の絆を表す" },
      { en: "Doby is a dog: a loyal friend who protects family and home", ja: "ドービーは犬。家族と家を守る忠実な友" },
      { en: "Red and green create a Christmas atmosphere", ja: "赤と緑で、クリスマスの雰囲気に" }
    ],
    result: { en: "", ja: "" },
    more: [   // extra sections in Inspect: a title, then small headings with text
      { title: { en: "CHARACTERS", ja: "キャラクター" },
        items: [
          { h: { en: "Holly ホリー", ja: "ホリー" }, t: { en: "Strong-willed and serious about work. Not strict, but dislikes waste and goofing around.", ja: "意志が強く、仕事に真剣。厳しくはないけれど、無駄やふざけることは苦手。" } },
          { h: { en: "Doby ドービー", ja: "ドービー" }, t: { en: "Honest and curious. Loves learning and is happy being with Holly. Still young, so easily distracted.", ja: "素直で好奇心旺盛。学ぶことが好きで、ホリーと一緒にいるのがうれしい。まだ若いので、気が散りやすい。" } }
        ] }
    ],
    gallery: [
      ["images/works/holly-and-doby/01-main-visual.jpg", "Main visual", "メインビジュアル"],
      ["images/works/holly-and-doby/02-logo.jpg", "Logo", "ロゴ"],
      ["images/works/holly-and-doby/03-holly.jpg", "Holly", "ホリー"],
      ["images/works/holly-and-doby/04-doby.jpg", "Doby", "ドービー"],
      ["images/works/holly-and-doby/05-character-concept-holly.jpg", "Character concept: Holly", "キャラクターコンセプト：ホリー"],
      ["images/works/holly-and-doby/06-character-concept-doby.jpg", "Character concept: Doby", "キャラクターコンセプト：ドービー"],
      ["images/works/holly-and-doby/07-merch-designs.jpg", "Merch designs", "グッズデザイン"],
      ["images/works/holly-and-doby/08-merch-t-shirt.jpg", "Merch: T-shirt", "グッズ：Tシャツ"],
      ["images/works/holly-and-doby/09-merch-tote-bag.jpg", "Merch: tote bag", "グッズ：トートバッグ"],
      ["images/works/holly-and-doby/10-merch-mug.jpg", "Merch: mug", "グッズ：マグカップ"],
      ["images/works/holly-and-doby/11-merch-zip-pouch.jpg", "Merch: zip pouch", "グッズ：ポーチ"],
      ["images/works/holly-and-doby/12-character-booklet-cover.jpg", "Character booklet cover", "キャラクターブックレット表紙"],
      ["images/works/holly-and-doby/b01-booklet.jpg", "Character booklet page 1", "キャラクターブックレット 1"],
      ["images/works/holly-and-doby/b02-booklet.jpg", "Character booklet page 2", "キャラクターブックレット 2"],
      ["images/works/holly-and-doby/b03-booklet.jpg", "Character booklet page 3", "キャラクターブックレット 3"],
      ["images/works/holly-and-doby/b04-booklet.jpg", "Character booklet page 4", "キャラクターブックレット 4"],
      ["images/works/holly-and-doby/b05-booklet.jpg", "Character booklet page 5", "キャラクターブックレット 5"],
      ["images/works/holly-and-doby/b06-booklet.jpg", "Character booklet page 6", "キャラクターブックレット 6"],
      ["images/works/holly-and-doby/b07-booklet.jpg", "Character booklet page 7", "キャラクターブックレット 7"],
      ["images/works/holly-and-doby/b08-booklet.jpg", "Character booklet page 8", "キャラクターブックレット 8"],
      ["images/works/holly-and-doby/b09-booklet.jpg", "Character booklet page 9", "キャラクターブックレット 9"],
      ["images/works/holly-and-doby/b10-booklet.jpg", "Character booklet page 10", "キャラクターブックレット 10"],
      ["images/works/holly-and-doby/b11-booklet.jpg", "Character booklet page 11", "キャラクターブックレット 11"]
    ]
  },

  /* ======================= OTHER WORKS ======================= */
  {   // To the Moon
    cat: "other",
    img: "images/works/to-the-moon/01-gallery-mockup.jpg",
    name: { en: "To the Moon", ja: "月へ" },
    type: { en: "Poster, TGC Poster Award 2026 (theme: Vision)", ja: "ポスター・TGCポスターアワード2026（テーマ：Vision）" },
    year: "2026",
    tools: ["Photoshop", "Illustrator"],
    hook: { en: "\"Imagine it, believe it, and you can make it real.\"", ja: "「想像し、信じれば、実現できる」" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "“Imagine it, believe it, and you can make it real.” Every great human achievement starts with a vision or a dream. Inspired by Tom Fitzgerald’s words “If you can dream it, you can do it,” the poster shows vision as more than seeing: it is imagining what lies beyond and believing it can happen. Space exploration is the symbol, since reaching the sky once seemed impossible.", ja: "人類の偉大な達成はすべて夢から始まる。ビジョンとは、目の前のものから可能性を想像し、人の力を信じ、それを行動に移し、最後までやり遂げる力である。進歩は「絶対にできる」という強い信念から生まれ、不可能を可能に変える。宇宙開発は、かつて誰かが月を見上げ、「いつかあそこへ行く」と信じたことから実現した。" },
    process: [],
    points: [
      { en: "The hand stands for people, effort and the start of every idea; reaching upward shows the will to go past limits", ja: "手は人・努力・アイデアの始まり。上へ伸ばす姿で、限界を超える意志を表現" },
      { en: "The neon line is the vision itself, running from the hand to the rocket and moon as an idea becomes reality", ja: "ネオンの線はビジョンそのもの。手からロケット、月へとつながり、アイデアが現実になる" },
      { en: "The rocket and moon symbolize space exploration and dreams achieved through effort and belief", ja: "ロケットと月は、努力と信念でかなえる宇宙開発と夢の象徴" },
      { en: "The eye follows hand → line → moon; a dark background makes the neon glow stand out", ja: "視線は手→線→月へと流れ、暗い背景でネオンの光を際立たせる" }
    ],
    result: { en: "Selected work, TGC Poster Award 2026 (theme: Vision). Tokyo Designer Academy × Tokyo Graphic Designers Club.", ja: "TGCポスターアワード2026（テーマ：Vision）入選。東京デザイナー・アカデミー × 東京グラフィックデザイナーズクラブ。" },
    gallery: [
      ["images/works/to-the-moon/01-gallery-mockup.jpg", "Gallery mockup", "ギャラリー展示イメージ"],
      ["images/works/to-the-moon/02-poster.jpg", "Poster", "ポスター"],
      ["images/works/to-the-moon/03-selected-work-tgc-poster-awa.jpg", "Selected work, TGC Poster Award 2026", "TGCポスターアワード2026 入選"]
    ]
  },
  {   // Chappy's Hand
    cat: "other",
    img: "images/works/chappys-hand/01-gallery-mockup.jpg",
    name: { en: "Chappy's Hand", ja: "チャッピの手" },
    type: { en: "Poster, JAGDA International Student Poster Award 2026", ja: "ポスター・JAGDA国際学生ポスターアワード2026" },
    year: "2026",
    tools: ["Photoshop","Illustrator"],
    hook: { en: "\"It was never a competition. It has always been collaboration.\"", ja: "「It was never a competition. It has always been collaboration.」" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "Throughout history, new technologies have brought fear and uncertainty, and people have hesitated to accept change. Once it was factory machines; today it is AI. Through a human hand reaching toward AI, the poster shows harmony as choosing understanding over fear, with people and AI building the future together.", ja: "歴史の中で、新しい技術は何度も不安や恐れを生み、人々はその変化を受け入れることをためらってきた。昔は工場の機械、今はAIもその一つである。この作品は、AIへ手を伸ばす人の姿を通して、恐れではなく理解を選び、人とAIが共に未来を築く調和を表現した。" },
    process: [],
    points: [
      { en: "A yin-yang composition: people and technology as two halves of one whole, not opposites", ja: "陰陽の構図で、人とテクノロジーを対立ではなく一つの全体の両半分として表現" },
      { en: "The AI hand is drawn as line art that breaks into pixels; the human hand is a photo", ja: "AIの手はピクセルに崩れる線画、人の手は写真" },
      { en: "Light gathers where the two hands almost touch, marking the moment of understanding", ja: "二つの手が触れそうな場所に光を集め、理解の瞬間を表現" },
      { en: "The tagline turns the usual \"AI vs. humans\" story into collaboration", ja: "キャッチコピーで「AI対人間」を協力の物語に" }
    ],
    result: { en: "Entry, JAGDA International Student Poster Award 2026, theme: Harmony.", ja: "JAGDA国際学生ポスターアワード2026 応募作品（テーマ：Harmony）。" },
    gallery: [
      ["images/works/chappys-hand/01-gallery-mockup.jpg", "Gallery mockup", "ギャラリー展示イメージ"],
      ["images/works/chappys-hand/02-poster.jpg", "Poster", "ポスター"],
      ["images/works/chappys-hand/03-sketch-of-the-ai-hand.jpg", "Sketch of the AI hand", "AIの手のスケッチ"]
    ]
  },
  {   // Gluttony
    cat: "other",
    img: "images/works/gluttony/01-magazine-mockup.jpg",
    name: { en: "Gluttony", ja: "健啖（Gluttony）" },
    type: { en: "Magazine cover (idea アイデア)", ja: "雑誌表紙（idea アイデア）" },
    year: "",
    tools: ["Photoshop","Illustrator"],
    hook: { en: "The dark side of our relationship with food.", ja: "食と人間の、語られない負の側面。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "A magazine cover on the theme of gastronomy. It reads gastronomy as the relationship between food and people, and focuses on its rarely discussed dark side. Through gluttony and eating disorders, it shows excessive consumption and distorted eating with deliberately unsettling imagery.", ja: "「ガストロノミー」をテーマにした雑誌の表紙です。ガストロノミーを「食と人との関係」として捉え、あまり語られることのない、その暗い側面に焦点を当てました。暴食や摂食障害を通して、過剰な消費とゆがんだ食のあり方を、あえて不安をかきたてるビジュアルで表現しています。" },
    process: [
      { en: "Rough sketch and line art in PENUP", ja: "PENUPでラフと線画" },
      { en: "Photoshop: filters and color correction", ja: "Photoshopでフィルターと色調補正" }
    ],
    points: [
      { en: "Sketch and line art blended in Photoshop for a mixed, textured look", ja: "スケッチと線画をPhotoshopで重ね、質感のある仕上がりに" },
      { en: "My own food photos used as visual elements and as texture", ja: "自分で撮影した食べ物の写真を、素材と質感として使用" },
      { en: "Reds and flesh pinks dominate to make the image feel overwhelming, like overeating", ja: "赤と肉のようなピンクを多く使い、食べすぎたときのような圧倒される感覚に" }
    ],
    result: { en: "", ja: "" },
    gallery: [
      ["images/works/gluttony/01-magazine-mockup.jpg", "Magazine mockup", "雑誌モックアップ"],
      ["images/works/gluttony/02-magazine-cover.jpg", "Magazine cover", "雑誌表紙"],
      ["images/works/gluttony/03-rough-sketch.jpg", "Rough sketch", "ラフスケッチ"],
      ["images/works/gluttony/04-line-art.jpg", "Line art", "線画"],
      ["images/works/gluttony/05-coloring.jpg", "Coloring", "着彩"],
      ["images/works/gluttony/06-adding-the-food-photos.jpg", "Adding the food photos", "食べ物の写真を合成"]
    ]
  },
  {   // Chronos
    cat: "other",
    img: "images/works/chronos/01-cinema-lightbox.jpg",
    name: { en: "Chronos", ja: "CHRONOS 神々の創造者" },
    type: { en: "Sci-fi movie poster · 神々の創造者", ja: "SF映画ポスター" },
    year: "",
    tools: ["Photoshop"],
    hook: { en: "What if torii gates were portals to another world?", ja: "もし鳥居が異世界へのポータルだったら？" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "A sci-fi movie poster built on the concept \"belief creates gods.\" It combines the Japanese idea of torii gates as pathways for gods with Greek mythology. Starting from \"what if torii were portals to another world?\", it explores how human belief gives rise to gods.", ja: "「信仰が神をつくる」をコンセプトにした、SF映画のポスターです。鳥居を神様の通り道とする日本の考え方と、ギリシャ神話を組み合わせました。「もし鳥居が異世界への入口だったら？」という発想から、人の信じる心がどのように神を生み出すのかを描いています。" },
    process: [
      { en: "Rough sketch for the layout", ja: "レイアウトのラフスケッチ" },
      { en: "Protagonist drawn with the pen tool", ja: "ペンツールで主人公を描画" },
      { en: "My photos, edited into the poster", ja: "自分で撮影した写真を加工して合成" }
    ],
    points: [
      { en: "Torii, portal and protagonist frame each other, pulling the eye straight to her", ja: "鳥居・ポータル・主人公が重なり合う構図で、視線をまっすぐ主人公へ" },
      { en: "A quiet, dark shrine against a loud neon city tells of two worlds without words", ja: "静かで暗い神社と、にぎやかなネオンの街。言葉なしで2つの世界を伝える" },
      { en: "Shown from behind, so the viewer follows her and wonders who she is", ja: "後ろ姿で描き、見る人が彼女の後を追い「誰だろう？」と想像できるように" },
      { en: "Her red cape matches the torii, tying her to the world she’s leaving", ja: "赤いマントを鳥居の赤とそろえ、彼女が去ろうとしている世界とつなげる" },
      { en: "Halftone texture unites my photos and illustration into one world", ja: "ハーフトーンの質感で、自分の写真とイラストをひとつの世界にまとめる" },
      { en: "Title placed at the bottom, so the torii fills the top and feels towering", ja: "タイトルを下に置き、上部いっぱいの鳥居をそびえ立つように見せる" }
    ],
    result: { en: "", ja: "" },
    gallery: [
      ["images/works/chronos/01-cinema-lightbox.jpg", "Cinema lightbox", "映画館のライトボックス"],
      ["images/works/chronos/02-poster.jpg", "Poster", "ポスター"],
      ["images/works/chronos/03-rough-sketch.jpg", "Rough sketch", "ラフスケッチ"],
      ["images/works/chronos/04-my-photo-of-the-torii.jpg", "My photo of the torii", "自分で撮影した鳥居"],
      ["images/works/chronos/05-adding-the-portal.jpg", "Adding the portal", "ポータルを合成"],
      ["images/works/chronos/06-the-protagonist.jpg", "The protagonist", "主人公"],
      ["images/works/chronos/07-framed-poster.jpg", "Framed poster", "額装ポスター"]
    ]
  },
  {   // Urameshi
    cat: "other",
    img: "images/works/urameshi/01-framed-print.jpg",
    name: { en: "Urameshi", ja: "ウラメシ" },
    type: { en: "Original yōkai (妖怪) main visual", ja: "オリジナル妖怪のメインビジュアル" },
    year: "",
    tools: ["Photoshop"],
    hook: { en: "A yōkai born from wasted food.", ja: "無駄にされた食べ物から生まれた妖怪。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "A main visual for an original yōkai. Inspired by my own experience of wasting food, Urameshi gives form to the feelings of lives that were wasted. Through the feeling of \"mottainai,\" Urameshi is a reminder of how precious food, life and resources are.", ja: "オリジナル妖怪のメインビジュアルです。自分自身が食べ物を無駄にしてしまった経験から、無駄にされた命の思いを形にしたのがウラメシです。「もったいない」という気持ちを通して、食べ物や命、資源の大切さを思い出させてくれる存在です。" },
    process: [
      { en: "Hand-drawn sketch", ja: "手描きのスケッチ" },
      { en: "Scanned, cleaned into line art", ja: "スキャンして線画に" },
      { en: "Colored", ja: "着彩" },
      { en: "Background photo: original → edited", ja: "背景写真：元の写真→加工" }
    ],
    points: [
      { en: "Only one eye peeks through the tentacles, quietly watching instead of attacking", ja: "触手の間から片目だけがのぞき、襲うのではなく静かに見つめる" },
      { en: "It watches a fisherman, the life that was taken looking back at the people who take it", ja: "漁師を見つめる姿で、奪われた命が、奪う人間を見返す" },
      { en: "A bright red octopus in a cold blue scene, so it feels out of place, like a yokai", ja: "冷たい青の景色に真っ赤なタコを置き、妖怪らしい違和感を" },
      { en: "Large in front, the fisherman small behind, so the eye follows its gaze", ja: "手前に大きく、奥に小さく漁師を置き、視線がその目線をたどるように" },
      { en: "My own beach photo, edited into a painted look, with ripples blending in the illustration", ja: "自分で撮影した海の写真を絵画風に加工し、波紋でイラストとなじませる" },
      { en: "The name comes from 「うらめしや」, the grudge of a wasted life", ja: "名前の由来は「うらめしや」。無駄にされた命の恨み" }
    ],
    result: { en: "", ja: "" },
    gallery: [
      ["images/works/urameshi/01-framed-print.jpg", "Framed print", "額装プリント"],
      ["images/works/urameshi/02-main-visual.jpg", "Main visual", "メインビジュアル"],
      ["images/works/urameshi/03-sketch.jpg", "Sketch", "スケッチ"],
      ["images/works/urameshi/04-line-art.jpg", "Line art", "線画"],
      ["images/works/urameshi/05-coloring.jpg", "Coloring", "着彩"],
      ["images/works/urameshi/06-my-beach-photo-edited.jpg", "My beach photo, edited", "自分で撮影した海の写真を加工"],
      ["images/works/urameshi/07-postcards.jpg", "Postcards", "ポストカード"],
      ["images/works/urameshi/08-mug.jpg", "Mug", "マグカップ"]
    ]
  },
  {   // Logo Wall
    cat: "other",
    wall: true,   // shows the logos as a clickable wall in the Inspect window
    img: "images/works/logo-wall/cover.jpg",
    name: { en: "Logo Wall", ja: "ロゴウォール" },
    type: { en: "Logo design · logos from across my projects", ja: "ロゴデザイン・各プロジェクトのロゴ" },
    year: "",
    tools: ["Photoshop", "Illustrator"],
    hook: { en: "Logos from across my projects.", ja: "各プロジェクトのロゴをまとめました。" },     // one short line in the preview
    /* ---- case study (Inspect window) ---- */
    role: { en: "", ja: "" },
    target: { en: "", ja: "" },
    goal: { en: "", ja: "" },
    concept: { en: "Logos I designed for my projects, from shop brands to my own personal mark. Click a logo to see it larger and read the idea behind it.", ja: "ショップのブランドから自分のパーソナルロゴまで、各プロジェクトでデザインしたロゴです。ロゴをクリックすると、大きな画像と込めた想いが見られます。" },
    process: [],
    points: [],
    result: { en: "", ja: "" },
    note: { en: "The “COOKIE POCKET” lettering in the Cookie Pocket logo was provided by my teacher. The character is my own design.", ja: "Cookie Pocketロゴの「COOKIE POCKET」の文字は提供素材です。キャラクターは自作です。" },
    /* Logo wall: one line per logo -> ["image", "Name — description", "名前 — 説明"] */
    gallery: [
      ["images/works/logo-wall/holly-and-doby.png", "Holly & Doby — Holly for protection, a red ribbon for the bond between them", "Holly & Doby — 守りのヒイラギと、2人の絆を表す赤いリボン"],
      ["images/works/logo-wall/cookie-pocket.png", "Cookie Pocket — The shop's name made literal: a cookie tucked in a pocket", "Cookie Pocket — 店名そのまま、ポケットに入ったクッキー"],
      ["images/works/logo-wall/nikokyu.png", "Niko Kyu Dental Clinic — A smiling cat mascot that turns a scary clinic into a cat café welcome", "ニコきゅう歯科 — 怖い歯医者を、猫カフェのような歓迎に変える笑顔の猫"],
      ["images/works/logo-wall/kuramae.png", "Kuramae Kindergarten (redesign) — Keeps the school's bird and red, softened to feel warmer to parents", "蔵前幼稚園（リデザイン） — 園の鳥と赤を残し、保護者にやさしい印象に"],
      ["images/works/logo-wall/pulse-horizon.png", "Pulse Horizon — A heart on a heartbeat line, the festival's \"pulse\" in graffiti", "Pulse Horizon — 鼓動のラインにハート。フェスの「パルス」をグラフィティで"],
      ["images/works/logo-wall/kanji-arcana.png", "Kanji Arcana — A crescent moon forms the \"C,\" lit by a guiding star, like a spellbook title", "漢字Arcana — 三日月が「C」になり、導きの星が灯る魔導書風タイトル"],
      ["images/works/logo-wall/personal-logo.png", "Personal logo — My initials, A and I, drawn in one stroke that ends in a heart", "パーソナルロゴ — イニシャルA・Iを一筆書きで、最後はハートに"],
      ["images/works/logo-wall/personal-logo-lion.png", "Personal logo (alt) — A lion for my sign, Leo, and the courage to start over in Japan", "パーソナルロゴ（別案） — 獅子座のライオンと、日本で再出発する勇気"]
    ]
  }
];
