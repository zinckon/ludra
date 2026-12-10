/* Traducciones de la web de simuladores de AION 2.
   Cada texto de la página tiene data-i18n="clave". Para agregar un texto nuevo,
   sumá la clave en los 8 idiomas. */
(function () {
  var LANGS = [
    { code: "es", label: "ES", flag: "ar", html: "es", name: "Español" },
    { code: "pt", label: "PT", flag: "br", html: "pt-BR", name: "Português" },
    { code: "en", label: "EN", flag: "us", html: "en", name: "English" },
    { code: "fr", label: "FR", flag: "fr", html: "fr", name: "Français" },
    { code: "it", label: "IT", flag: "it", html: "it", name: "Italiano" },
    { code: "ko", label: "KR", flag: "kr", html: "ko", name: "한국어" },
    { code: "zh", label: "ZH", flag: "cn", html: "zh-CN", name: "简体中文" },
    { code: "tw", label: "TW", flag: "tw", html: "zh-TW", name: "繁體中文" }
  ];

  var T = {
    es: {
      "name.dur": "Draupnir + Urugugu + Orbes", "name.zikel_full": "Zikel Completo",
      "badge.play": "Jugar →", "nav.ready": "Disponible", "sim.focus": "Hacé clic en el simulador para usar el teclado.", "sim.full": "Pantalla completa", "sim.open": "Abrir en pestaña nueva",
      "lang.label": "Idioma",
      "nav.home": "Inicio", "nav.sims": "Simuladores", "nav.creator": "Creador", "nav.soon": "pronto",
      "sec.expedition": "Expedición", "sec.dungeons": "Mazmorras diarias", "sec.sanctuary": "Santuario",
      "sec.ludra": "Forja Abismal: Ludra", "sec.purif": "Purificatorio de Erosión",
      "mech.title": "Mecánica {name}", "mech.full": "Mecánica Completa", "name.orbes": "Orbes",
      "home.doc": "AION 2 · Simuladores de mecánicas | La Academia Shugo",
      "title.suffix": "Simuladores AION 2",
      "home.tag": "Simuladores de mecánicas", "home.sub": "Simuladores",
      "home.lead": "Practicá las mecánicas de Expediciones, Mazmorras y Santuarios antes de entrar. Gratis, en varios idiomas y hecho para la comunidad por La Academia Shugo.",
      "home.btn_sims": "Ver simuladores", "home.btn_yt": "Guías en YouTube",
      "card.exp": "Simuladores de las mecánicas de las Expediciones.",
      "card.dun": "Practicá las mecánicas de las mazmorras diarias.",
      "card.sanc": "Forja Abismal: Ludra y Purificatorio de Erosión.",
      "badge.dev": "En desarrollo", "badge.enter": "Entrar →",
      "creator.title": "Hecho por Zinckon",
      "creator.text": "Guías, tutoriales y consejos de AION 2 en La Academia Shugo. Si los simuladores te sirven, pasate por el canal o apoyá el proyecto.",
      "creator.donate": "Donar",
      "footer.l1": "Simuladores de AION 2 · Proyecto gratuito de la comunidad hecho por Zinckon · La Academia Shugo.",
      "footer.l2": "AION 2 es marca de NCSOFT; este sitio no está afiliado oficialmente.",
      "page.exp": "Simuladores de las mecánicas de las Expediciones de AION 2.",
      "page.dun": "Simuladores de las mecánicas de las mazmorras diarias de AION 2.",
      "page.sanc": "Elegí el santuario que querés practicar.",
      "page.ludra": "Elegí la mecánica que querés practicar.",
      "page.purif": "Simuladores de las mecánicas del Purificatorio de Erosión.",
      "card.ludra": "Draupnir + Urugugu + Orbes, Zikel completo, Bingo y la mecánica completa.",
      "mech.card": "Practicá la mecánica de {name} paso a paso.",
      "mech.full_card": "Practicá la secuencia completa del santuario, de principio a fin.",
      "mech.page": "Practicá la mecánica de {name}.",
      "mech.full_page": "Practicá la secuencia completa de Forja Abismal: Ludra.",
      "stage.title": "Simulador en desarrollo", "stage.text": "Muy pronto vas a poder practicar acá."
    },
    pt: {
      "name.dur": "Draupnir + Urugugu + Orbes", "name.zikel_full": "Zikel Completo",
      "badge.play": "Jogar →", "nav.ready": "Disponível", "sim.focus": "Clique no simulador para usar o teclado.", "sim.full": "Tela cheia", "sim.open": "Abrir em nova aba",
      "lang.label": "Idioma",
      "nav.home": "Início", "nav.sims": "Simuladores", "nav.creator": "Criador", "nav.soon": "em breve",
      "sec.expedition": "Expedição", "sec.dungeons": "Masmorras diárias", "sec.sanctuary": "Santuário",
      "sec.ludra": "Forja Abissal: Ludra", "sec.purif": "Purificatório da Erosão",
      "mech.title": "Mecânica {name}", "mech.full": "Mecânica Completa", "name.orbes": "Orbes",
      "home.doc": "AION 2 · Simuladores de mecânicas | La Academia Shugo",
      "title.suffix": "Simuladores AION 2",
      "home.tag": "Simuladores de mecânicas", "home.sub": "Simuladores",
      "home.lead": "Pratique as mecânicas de Expedições, Masmorras e Santuários antes de entrar. Grátis, em vários idiomas e feito para a comunidade pela La Academia Shugo.",
      "home.btn_sims": "Ver simuladores", "home.btn_yt": "Guias no YouTube",
      "card.exp": "Simuladores das mecânicas das Expedições.",
      "card.dun": "Pratique as mecânicas das masmorras diárias.",
      "card.sanc": "Forja Abissal: Ludra e Purificatório da Erosão.",
      "badge.dev": "Em desenvolvimento", "badge.enter": "Entrar →",
      "creator.title": "Feito por Zinckon",
      "creator.text": "Guias, tutoriais e dicas de AION 2 na La Academia Shugo. Se os simuladores te ajudarem, passe no canal ou apoie o projeto.",
      "creator.donate": "Doar",
      "footer.l1": "Simuladores de AION 2 · Projeto gratuito da comunidade feito por Zinckon · La Academia Shugo.",
      "footer.l2": "AION 2 é uma marca da NCSOFT; este site não é afiliado oficialmente.",
      "page.exp": "Simuladores das mecânicas das Expedições de AION 2.",
      "page.dun": "Simuladores das mecânicas das masmorras diárias de AION 2.",
      "page.sanc": "Escolha o santuário que você quer praticar.",
      "page.ludra": "Escolha a mecânica que você quer praticar.",
      "page.purif": "Simuladores das mecânicas do Purificatório da Erosão.",
      "card.ludra": "Draupnir + Urugugu + Orbes, Zikel completo, Bingo e a mecânica completa.",
      "mech.card": "Pratique a mecânica de {name} passo a passo.",
      "mech.full_card": "Pratique a sequência completa do santuário, do início ao fim.",
      "mech.page": "Pratique a mecânica de {name}.",
      "mech.full_page": "Pratique a sequência completa da Forja Abissal: Ludra.",
      "stage.title": "Simulador em desenvolvimento", "stage.text": "Em breve você poderá praticar aqui."
    },
    en: {
      "name.dur": "Draupnir + Urugugu + Orbs", "name.zikel_full": "Full Zikel",
      "badge.play": "Play →", "nav.ready": "Available", "sim.focus": "Click the simulator to use the keyboard.", "sim.full": "Fullscreen", "sim.open": "Open in new tab",
      "lang.label": "Language",
      "nav.home": "Home", "nav.sims": "Simulators", "nav.creator": "Creator", "nav.soon": "soon",
      "sec.expedition": "Expedition", "sec.dungeons": "Daily Dungeons", "sec.sanctuary": "Sanctuary",
      "sec.ludra": "Abyssal Forge: Ludra", "sec.purif": "Erosion Purification Chamber",
      "mech.title": "{name} Mechanic", "mech.full": "Full Mechanic", "name.orbes": "Orbs",
      "home.doc": "AION 2 · Mechanics Simulators | La Academia Shugo",
      "title.suffix": "AION 2 Simulators",
      "home.tag": "Mechanics simulators", "home.sub": "Simulators",
      "home.lead": "Practice the mechanics of Expeditions, Dungeons and Sanctuaries before you go in. Free, multilingual and made for the community by La Academia Shugo.",
      "home.btn_sims": "View simulators", "home.btn_yt": "YouTube guides",
      "card.exp": "Simulators for Expedition mechanics.",
      "card.dun": "Practice the daily dungeon mechanics.",
      "card.sanc": "Abyssal Forge: Ludra and Erosion Purification Chamber.",
      "badge.dev": "In development", "badge.enter": "Enter →",
      "creator.title": "Made by Zinckon",
      "creator.text": "AION 2 guides, tutorials and tips at La Academia Shugo. If the simulators help you, drop by the channel or support the project.",
      "creator.donate": "Donate",
      "footer.l1": "AION 2 Simulators · Free community project made by Zinckon · La Academia Shugo.",
      "footer.l2": "AION 2 is a trademark of NCSOFT; this site is not officially affiliated.",
      "page.exp": "Simulators for AION 2 Expedition mechanics.",
      "page.dun": "Simulators for AION 2 daily dungeon mechanics.",
      "page.sanc": "Choose the sanctuary you want to practice.",
      "page.ludra": "Choose the mechanic you want to practice.",
      "page.purif": "Simulators for the Erosion Purification Chamber mechanics.",
      "card.ludra": "Draupnir + Urugugu + Orbs, full Zikel, Bingo and the full mechanic.",
      "mech.card": "Practice the {name} mechanic step by step.",
      "mech.full_card": "Practice the full sanctuary sequence from start to finish.",
      "mech.page": "Practice the {name} mechanic.",
      "mech.full_page": "Practice the full Abyssal Forge: Ludra sequence.",
      "stage.title": "Simulator in development", "stage.text": "Coming soon: you'll be able to practice here."
    },
    fr: {
      "name.dur": "Draupnir + Urugugu + Orbes", "name.zikel_full": "Zikel complet",
      "badge.play": "Jouer →", "nav.ready": "Disponible", "sim.focus": "Clique sur le simulateur pour utiliser le clavier.", "sim.full": "Plein écran", "sim.open": "Ouvrir dans un nouvel onglet",
      "lang.label": "Langue",
      "nav.home": "Accueil", "nav.sims": "Simulateurs", "nav.creator": "Créateur", "nav.soon": "bientôt",
      "sec.expedition": "Expédition", "sec.dungeons": "Donjons quotidiens", "sec.sanctuary": "Sanctuaire",
      "sec.ludra": "Forge Abyssale : Ludra", "sec.purif": "Purificatoire de l'Érosion",
      "mech.title": "Mécanique {name}", "mech.full": "Mécanique complète", "name.orbes": "Orbes",
      "home.doc": "AION 2 · Simulateurs de mécaniques | La Academia Shugo",
      "title.suffix": "Simulateurs AION 2",
      "home.tag": "Simulateurs de mécaniques", "home.sub": "Simulateurs",
      "home.lead": "Entraînez-vous aux mécaniques des Expéditions, Donjons et Sanctuaires avant d'y entrer. Gratuit, multilingue et créé pour la communauté par La Academia Shugo.",
      "home.btn_sims": "Voir les simulateurs", "home.btn_yt": "Guides sur YouTube",
      "card.exp": "Simulateurs des mécaniques des Expéditions.",
      "card.dun": "Entraînez-vous aux mécaniques des donjons quotidiens.",
      "card.sanc": "Forge Abyssale : Ludra et Purificatoire de l'Érosion.",
      "badge.dev": "En développement", "badge.enter": "Entrer →",
      "creator.title": "Créé par Zinckon",
      "creator.text": "Guides, tutoriels et conseils sur AION 2 dans La Academia Shugo. Si les simulateurs vous aident, passez sur la chaîne ou soutenez le projet.",
      "creator.donate": "Faire un don",
      "footer.l1": "Simulateurs AION 2 · Projet communautaire gratuit créé par Zinckon · La Academia Shugo.",
      "footer.l2": "AION 2 est une marque de NCSOFT ; ce site n'est pas affilié officiellement.",
      "page.exp": "Simulateurs des mécaniques des Expéditions d'AION 2.",
      "page.dun": "Simulateurs des mécaniques des donjons quotidiens d'AION 2.",
      "page.sanc": "Choisissez le sanctuaire sur lequel vous entraîner.",
      "page.ludra": "Choisissez la mécanique sur laquelle vous entraîner.",
      "page.purif": "Simulateurs des mécaniques du Purificatoire de l'Érosion.",
      "card.ludra": "Draupnir + Urugugu + Orbes, Zikel complet, Bingo et la mécanique complète.",
      "mech.card": "Entraînez-vous à la mécanique de {name} étape par étape.",
      "mech.full_card": "Entraînez-vous à la séquence complète du sanctuaire, du début à la fin.",
      "mech.page": "Entraînez-vous à la mécanique de {name}.",
      "mech.full_page": "Entraînez-vous à la séquence complète de la Forge Abyssale : Ludra.",
      "stage.title": "Simulateur en développement", "stage.text": "Bientôt, vous pourrez vous entraîner ici."
    },
    it: {
      "name.dur": "Draupnir + Urugugu + Sfere", "name.zikel_full": "Zikel completo",
      "badge.play": "Gioca →", "nav.ready": "Disponibile", "sim.focus": "Fai clic sul simulatore per usare la tastiera.", "sim.full": "Schermo intero", "sim.open": "Apri in una nuova scheda",
      "lang.label": "Lingua",
      "nav.home": "Home", "nav.sims": "Simulatori", "nav.creator": "Creatore", "nav.soon": "presto",
      "sec.expedition": "Spedizione", "sec.dungeons": "Dungeon giornalieri", "sec.sanctuary": "Santuario",
      "sec.ludra": "Forgia Abissale: Ludra", "sec.purif": "Purificatorio dell'Erosione",
      "mech.title": "Meccanica {name}", "mech.full": "Meccanica completa", "name.orbes": "Sfere",
      "home.doc": "AION 2 · Simulatori di meccaniche | La Academia Shugo",
      "title.suffix": "Simulatori AION 2",
      "home.tag": "Simulatori di meccaniche", "home.sub": "Simulatori",
      "home.lead": "Allenati sulle meccaniche di Spedizioni, Dungeon e Santuari prima di entrare. Gratis, multilingue e creato per la community da La Academia Shugo.",
      "home.btn_sims": "Vedi i simulatori", "home.btn_yt": "Guide su YouTube",
      "card.exp": "Simulatori delle meccaniche delle Spedizioni.",
      "card.dun": "Allenati sulle meccaniche dei dungeon giornalieri.",
      "card.sanc": "Forgia Abissale: Ludra e Purificatorio dell'Erosione.",
      "badge.dev": "In sviluppo", "badge.enter": "Entra →",
      "creator.title": "Creato da Zinckon",
      "creator.text": "Guide, tutorial e consigli su AION 2 in La Academia Shugo. Se i simulatori ti sono utili, passa dal canale o sostieni il progetto.",
      "creator.donate": "Dona",
      "footer.l1": "Simulatori di AION 2 · Progetto gratuito della community creato da Zinckon · La Academia Shugo.",
      "footer.l2": "AION 2 è un marchio di NCSOFT; questo sito non è affiliato ufficialmente.",
      "page.exp": "Simulatori delle meccaniche delle Spedizioni di AION 2.",
      "page.dun": "Simulatori delle meccaniche dei dungeon giornalieri di AION 2.",
      "page.sanc": "Scegli il santuario su cui allenarti.",
      "page.ludra": "Scegli la meccanica su cui allenarti.",
      "page.purif": "Simulatori delle meccaniche del Purificatorio dell'Erosione.",
      "card.ludra": "Draupnir + Urugugu + Sfere, Zikel completo, Bingo e la meccanica completa.",
      "mech.card": "Allenati sulla meccanica di {name} passo dopo passo.",
      "mech.full_card": "Allenati sulla sequenza completa del santuario, dall'inizio alla fine.",
      "mech.page": "Allenati sulla meccanica di {name}.",
      "mech.full_page": "Allenati sulla sequenza completa della Forgia Abissale: Ludra.",
      "stage.title": "Simulatore in sviluppo", "stage.text": "Presto potrai allenarti qui."
    },
    ko: {
      "name.dur": "Draupnir + Urugugu + 오브", "name.zikel_full": "Zikel 전체",
      "badge.play": "플레이 →", "nav.ready": "이용 가능", "sim.focus": "키보드를 사용하려면 시뮬레이터를 클릭하세요.", "sim.full": "전체 화면", "sim.open": "새 탭에서 열기",
      "lang.label": "언어",
      "nav.home": "홈", "nav.sims": "시뮬레이터", "nav.creator": "제작자", "nav.soon": "예정",
      "sec.expedition": "원정", "sec.dungeons": "일일 던전", "sec.sanctuary": "성역",
      "sec.ludra": "심연의 대장간: Ludra", "sec.purif": "침식의 정화소",
      "mech.title": "{name} 기믹", "mech.full": "전체 기믹", "name.orbes": "오브",
      "home.doc": "AION 2 · 기믹 시뮬레이터 | La Academia Shugo",
      "title.suffix": "AION 2 시뮬레이터",
      "home.tag": "기믹 시뮬레이터", "home.sub": "시뮬레이터",
      "home.lead": "입장 전에 원정, 던전, 성역의 기믹을 연습하세요. 무료이며 여러 언어를 지원하고, La Academia Shugo가 커뮤니티를 위해 만들었습니다.",
      "home.btn_sims": "시뮬레이터 보기", "home.btn_yt": "YouTube 공략",
      "card.exp": "원정 기믹 시뮬레이터.",
      "card.dun": "일일 던전 기믹을 연습하세요.",
      "card.sanc": "심연의 대장간: Ludra와 침식의 정화소.",
      "badge.dev": "개발 중", "badge.enter": "입장 →",
      "creator.title": "Zinckon 제작",
      "creator.text": "La Academia Shugo의 AION 2 공략, 튜토리얼, 팁. 시뮬레이터가 도움이 되었다면 채널에 들르거나 프로젝트를 후원해 주세요.",
      "creator.donate": "후원하기",
      "footer.l1": "AION 2 시뮬레이터 · Zinckon이 만든 무료 커뮤니티 프로젝트 · La Academia Shugo.",
      "footer.l2": "AION 2는 NCSOFT의 상표이며, 이 사이트는 공식적으로 제휴되어 있지 않습니다.",
      "page.exp": "AION 2 원정 기믹 시뮬레이터.",
      "page.dun": "AION 2 일일 던전 기믹 시뮬레이터.",
      "page.sanc": "연습할 성역을 선택하세요.",
      "page.ludra": "연습할 기믹을 선택하세요.",
      "page.purif": "침식의 정화소 기믹 시뮬레이터.",
      "card.ludra": "Draupnir + Urugugu + 오브, Zikel 전체, Bingo 및 전체 기믹.",
      "mech.card": "{name} 기믹을 단계별로 연습하세요.",
      "mech.full_card": "성역 전체 순서를 처음부터 끝까지 연습하세요.",
      "mech.page": "{name} 기믹을 연습하세요.",
      "mech.full_page": "심연의 대장간: Ludra의 전체 순서를 연습하세요.",
      "stage.title": "시뮬레이터 개발 중", "stage.text": "곧 여기에서 연습할 수 있습니다."
    },
    zh: {
      "name.dur": "Draupnir + Urugugu + 宝珠", "name.zikel_full": "完整 Zikel",
      "badge.play": "开始 →", "nav.ready": "可用", "sim.focus": "点击模拟器即可使用键盘。", "sim.full": "全屏", "sim.open": "在新标签页打开",
      "lang.label": "语言",
      "nav.home": "首页", "nav.sims": "模拟器", "nav.creator": "创作者", "nav.soon": "即将推出",
      "sec.expedition": "远征", "sec.dungeons": "每日副本", "sec.sanctuary": "圣域",
      "sec.ludra": "深渊熔炉：Ludra", "sec.purif": "侵蚀净化所",
      "mech.title": "{name} 机制", "mech.full": "完整机制", "name.orbes": "宝珠",
      "home.doc": "AION 2 · 机制模拟器 | La Academia Shugo",
      "title.suffix": "AION 2 模拟器",
      "home.tag": "机制模拟器", "home.sub": "模拟器",
      "home.lead": "进入之前，先练习远征、副本和圣域的机制。免费、多语言，由 La Academia Shugo 为社区打造。",
      "home.btn_sims": "查看模拟器", "home.btn_yt": "YouTube 攻略",
      "card.exp": "远征机制模拟器。",
      "card.dun": "练习每日副本的机制。",
      "card.sanc": "深渊熔炉：Ludra 与侵蚀净化所。",
      "badge.dev": "开发中", "badge.enter": "进入 →",
      "creator.title": "由 Zinckon 制作",
      "creator.text": "La Academia Shugo 的 AION 2 攻略、教程和技巧。如果模拟器对你有帮助，欢迎来频道看看或支持这个项目。",
      "creator.donate": "捐助",
      "footer.l1": "AION 2 模拟器 · 由 Zinckon 制作的免费社区项目 · La Academia Shugo。",
      "footer.l2": "AION 2 是 NCSOFT 的商标；本网站与其无官方关联。",
      "page.exp": "AION 2 远征机制模拟器。",
      "page.dun": "AION 2 每日副本机制模拟器。",
      "page.sanc": "选择你想练习的圣域。",
      "page.ludra": "选择你想练习的机制。",
      "page.purif": "侵蚀净化所机制模拟器。",
      "card.ludra": "Draupnir + Urugugu + 宝珠、完整 Zikel、Bingo 以及完整机制。",
      "mech.card": "一步步练习 {name} 机制。",
      "mech.full_card": "从头到尾练习圣域的完整流程。",
      "mech.page": "练习 {name} 机制。",
      "mech.full_page": "练习深渊熔炉：Ludra 的完整流程。",
      "stage.title": "模拟器开发中", "stage.text": "很快就可以在这里练习了。"
    },
    tw: {
      "name.dur": "Draupnir + Urugugu + 寶珠", "name.zikel_full": "完整 Zikel",
      "badge.play": "開始 →", "nav.ready": "可用", "sim.focus": "點擊模擬器即可使用鍵盤。", "sim.full": "全螢幕", "sim.open": "在新分頁開啟",
      "lang.label": "語言",
      "nav.home": "首頁", "nav.sims": "模擬器", "nav.creator": "創作者", "nav.soon": "即將推出",
      "sec.expedition": "遠征", "sec.dungeons": "每日副本", "sec.sanctuary": "聖域",
      "sec.ludra": "深淵熔爐：Ludra", "sec.purif": "侵蝕淨化所",
      "mech.title": "{name} 機制", "mech.full": "完整機制", "name.orbes": "寶珠",
      "home.doc": "AION 2 · 機制模擬器 | La Academia Shugo",
      "title.suffix": "AION 2 模擬器",
      "home.tag": "機制模擬器", "home.sub": "模擬器",
      "home.lead": "進入之前，先練習遠征、副本和聖域的機制。免費、多語言，由 La Academia Shugo 為社群打造。",
      "home.btn_sims": "查看模擬器", "home.btn_yt": "YouTube 攻略",
      "card.exp": "遠征機制模擬器。",
      "card.dun": "練習每日副本的機制。",
      "card.sanc": "深淵熔爐：Ludra 與侵蝕淨化所。",
      "badge.dev": "開發中", "badge.enter": "進入 →",
      "creator.title": "由 Zinckon 製作",
      "creator.text": "La Academia Shugo 的 AION 2 攻略、教學與技巧。如果模擬器對你有幫助，歡迎來頻道看看或支持這個專案。",
      "creator.donate": "贊助",
      "footer.l1": "AION 2 模擬器 · 由 Zinckon 製作的免費社群專案 · La Academia Shugo。",
      "footer.l2": "AION 2 是 NCSOFT 的商標；本網站與其無官方關聯。",
      "page.exp": "AION 2 遠征機制模擬器。",
      "page.dun": "AION 2 每日副本機制模擬器。",
      "page.sanc": "選擇你想練習的聖域。",
      "page.ludra": "選擇你想練習的機制。",
      "page.purif": "侵蝕淨化所機制模擬器。",
      "card.ludra": "Draupnir + Urugugu + 寶珠、完整 Zikel、Bingo 以及完整機制。",
      "mech.card": "一步步練習 {name} 機制。",
      "mech.full_card": "從頭到尾練習聖域的完整流程。",
      "mech.page": "練習 {name} 機制。",
      "mech.full_page": "練習深淵熔爐：Ludra 的完整流程。",
      "stage.title": "模擬器開發中", "stage.text": "很快就能在這裡練習了。"
    }
  };

  var KEY = "aion2sim-lang";

  function t(lang, key, args) {
    var s = (T[lang] && T[lang][key]) || T.es[key] || key;
    if (args) {
      Object.keys(args).forEach(function (k) {
        var v = String(args[k]);
        if (v.charAt(0) === "@") v = t(lang, v.slice(1));
        s = s.replace("{" + k + "}", v);
      });
    }
    return s;
  }

  function readArgs(el) {
    var raw = el.getAttribute("data-i18n-args");
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved && T[saved]) return saved;
    var nav = (navigator.language || "es").toLowerCase();
    if (nav === "zh-tw" || nav === "zh-hk" || nav.indexOf("zh-hant") === 0) return "tw";
    var base = nav.split("-")[0];
    return T[base] ? base : "es";
  }

  function apply(lang) {
    var info = LANGS.filter(function (l) { return l.code === lang; })[0] || LANGS[0];
    document.documentElement.lang = info.html;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(lang, el.getAttribute("data-i18n"), readArgs(el));
    });

    var titleEl = document.querySelector("title[data-i18n-title]");
    if (titleEl) {
      var k = titleEl.getAttribute("data-i18n-title");
      var main = t(lang, k, readArgs(titleEl));
      document.title = k === "home.doc" ? main : main + " · " + t(lang, "title.suffix");
    }

    var cur = document.getElementById("lang-current");
    if (cur) {
      cur.querySelector("img").src = "/flag-" + info.flag + ".svg";
      cur.querySelector(".code").textContent = info.label;
      cur.setAttribute("aria-label", t(lang, "lang.label") + ": " + info.name);
    }
    document.querySelectorAll(".lang-menu button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-lang") === lang);
    });

    // los simuladores leen su idioma de aquí (mismo sitio)
    try { ["zk2_lang", "uru_lang", "bingo_lang"].forEach(function (k) { localStorage.setItem(k, JSON.stringify(lang)); }); } catch (e) {}
    document.querySelectorAll("iframe[data-sim]").forEach(function (f) {
      var src = f.getAttribute("data-sim");
      if (f.getAttribute("src") !== src) f.setAttribute("src", src);
      else if (f.contentWindow) f.contentWindow.location.reload();
    });
  }

  function buildMenu() {
    var ul = document.getElementById("lang-list");
    if (!ul) return;
    LANGS.forEach(function (l) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("data-lang", l.code);
      b.innerHTML = '<img src="/flag-' + l.flag + '.svg" alt="" width="24" height="18">' +
        '<span class="code">' + l.label + '</span><span class="lname">' + l.name + "</span>";
      b.addEventListener("click", function () {
        try { localStorage.setItem(KEY, l.code); } catch (e) {}
        apply(l.code);
        document.getElementById("lang").classList.remove("open");
      });
      li.appendChild(b);
      ul.appendChild(li);
    });

    var wrap = document.getElementById("lang");
    document.getElementById("lang-current").addEventListener("click", function (e) {
      e.stopPropagation();
      wrap.classList.toggle("open");
    });
    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) wrap.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") wrap.classList.remove("open");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-fullscreen]").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = document.getElementById(b.getAttribute("data-fullscreen"));
        if (f && f.requestFullscreen) f.requestFullscreen();
        if (f) f.focus();
      });
    });
    buildMenu();
    apply(detect());
  });
})();
