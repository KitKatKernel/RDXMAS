/* ==========================================================================
   Uncle Rick's Pittsburgh Sports Trivia Vault — Core App Logic (v3)
   19 Eras x 3 Tiers (Easy 20 / Medium 20 / Hard 10) + 190-Q Championship Vault
   10x4 Chibi Sprite Sheets + 6 Overhead Stadium Floodlights + All Debug Codes
   ========================================================================== */

(() => {
  "use strict";

  // =========================================================================
  // 1. EASY CUSTOMIZATION — Uncle Rick's Christmas Card Note
  // =========================================================================
  const CONFIG = {
    storageKey: "rickPittsburghTrivia_v3",
    activeRunKey: "rickPittsburghTrivia_activeRun_v3",
    questionsPerRun: 20,
    passScore: 14,
    tripleTimePoints: 3,

    greeting: "Merry Christmas, Uncle Rick.",
    messageParagraphs: [
      "Getting to meet you this summer was genuinely a pleasure. You have a rare way of making conversation feel completely natural, with none of the usual stiffness, and I genuinely hope we get the chance to know each other a lot better over time. I know I am terrible about messaging as often as I mean to, and I wish we lived close enough that stopping by for a visit did not require a whole production.",
      "In lieu of anything bought from a store, I built you this Pittsburgh trivia vault. I have been working on it partly for school and partly because my finances are currently in full broke-student territory. Hopefully it gives you a few good laughs over the holidays, and I cannot wait until the next time we get to catch up in person.",
      "Wishing you a really good Christmas,"
    ],
    signature: "James",

    championNoteParagraphs: [
      "Alright, hats off — you actually cleared all 19 eras across the Steelers, Pirates, Penguins, Pitt, and Penn State AND conquered the 190-question Championship Hard Mode vault. Not even the Angry Ref could find a flag to throw after that run.",
      "From the Steel Curtain, Clemente, and the Century Line all the way through Blitzburgh, Lemieux, Jágr, Crosby, Dorsett, Aaron Donald, and Linebacker U, you officially own the City of Champions.",
      "Thanks for playing through this thing, Uncle Rick, and thanks again for being so easy to talk to. Wishing you a really good Christmas!"
    ],

    coverImagePath: ""
  };

  // =========================================================================
  // 2. ERAS & 3-TIER MODE DEFINITIONS (Easy 20 / Medium 20 / Hard 10 + Vault)
  // =========================================================================
  const BANDS = [
    { id: "STEELERS-70S",  label: "1970s Steelers",         decade: "Steel Curtain Dynasty",    group: "favorite", stage: "steelers", subtitle: "Noll, Bradshaw, Mean Joe & 4 Rings" },
    { id: "STEELERS-80S",  label: "1980s Steelers",         decade: "Steel City Grit",          group: "favorite", stage: "steelers", subtitle: "Noll, Webster, Lipps & Woodson" },
    { id: "STEELERS-90S",  label: "1990s Steelers",         decade: "Blitzburgh Era",           group: "favorite", stage: "steelers", subtitle: "Cowher, Woodson, Bettis & SB XXX" },
    { id: "STEELERS-00S",  label: "2000s Steelers",         decade: "Stairway to Six",          group: "favorite", stage: "steelers", subtitle: "Cowher, Polamalu, Ward & 2 Rings" },
    { id: "STEELERS-10S",  label: "2010s–2020s Steelers",    decade: "Modern Black & Gold",      group: "favorite", stage: "steelers", subtitle: "Tomlin, Big Ben, Watt & Heyward" },
    { id: "PIRATES-70S",   label: "1960s–1970s Pirates",    decade: "We Are Family",            group: "pirates",  stage: "pirates",  subtitle: "Murtaugh, Clemente & Stargell" },
    { id: "PIRATES-80S",   label: "1980s Pirates",          decade: "Rebuild & Rivals",         group: "pirates",  stage: "pirates",  subtitle: "Leyland, Parker & Young Bonds" },
    { id: "PIRATES-90S",   label: "1990s Pirates",          decade: "Three-Peat NL East",       group: "pirates",  stage: "pirates",  subtitle: "Leyland, Bonds, Bonilla & Drabek" },
    { id: "PIRATES-00S",   label: "2000s Pirates",          decade: "PNC Park Dawn",            group: "pirates",  stage: "pirates",  subtitle: "McClendon, Bay, Sanchez & Wilson" },
    { id: "PIRATES-10S",   label: "2010s–2020s Pirates",    decade: "Buctober & Skenes",        group: "pirates",  stage: "pirates",  subtitle: "Hurdle, McCutchen & Paul Skenes" },
    { id: "PENS-70S",      label: "1970s Penguins",         decade: "Century Line Roots",       group: "pens",     stage: "pens",     subtitle: "Kelly, Pronovost, Brière & Igloo" },
    { id: "PENS-80S",      label: "1980s Penguins",         decade: "Arrival of Mario",         group: "pens",     stage: "pens",     subtitle: "Badger Bob, Lemieux #66 & Coffey" },
    { id: "PENS-90S",      label: "1990s Penguins",         decade: "Back-to-Back Cups",        group: "pens",     stage: "pens",     subtitle: "Bowman, Jágr #68 & Ron Francis" },
    { id: "PENS-00S",      label: "2000s Penguins",         decade: "Sid & Geno Ascend",        group: "pens",     stage: "pens",     subtitle: "Bylsma, Crosby, Malkin & 2009 Cup" },
    { id: "PENS-10S",      label: "2010s–2020s Penguins",   decade: "Back-to-Back Repeat",      group: "pens",     stage: "pens",     subtitle: "Sullivan, Crosby, Murray & Karlsson" },
    { id: "PITT-70S80S",   label: "1970s–1980s Pitt",       decade: "National Title & Marino",  group: "pitt",     stage: "pitt",     subtitle: "Majors, Dorsett #33 & Dan Marino" },
    { id: "PITT-00S20S",   label: "2000s–2020s Pitt",       decade: "Brawl & ACC Champs",       group: "pitt",     stage: "pitt",     subtitle: "Narduzzi, Donald #97 & Pickett" },
    { id: "PSU-70S90S",    label: "1970s–1990s Penn State", decade: "Linebacker U Titles",      group: "psu",      stage: "psu",      subtitle: "Cappelletti #22, Ham #33 & Titles" },
    { id: "PSU-00S20S",    label: "2000s–2020s Penn State", decade: "White Out & CFP Run",      group: "psu",      stage: "psu",      subtitle: "Franklin, Barkley #26 & Parsons" }
  ];

  const TIER_DEFS = [
    { tier: "easy",   suffix: "EASY",   name: "Easy",   questionsPerRun: 20, passScore: 14 },
    { tier: "medium", suffix: "MEDIUM", name: "Medium", questionsPerRun: 20, passScore: 14 },
    { tier: "hard",   suffix: "HARD",   name: "Hard",   questionsPerRun: 10, passScore: 7 }
  ];

  const MODES = [];
  BANDS.forEach((band) => {
    TIER_DEFS.forEach((t) => {
      MODES.push({
        id: `${band.id}-${t.suffix}`,
        bandId: band.id,
        bandLabel: band.label,
        team: band.id,
        decade: band.decade,
        pool: "band",
        tier: t.tier,
        tierName: t.name,
        difficulty: t.tier,
        questionsPerRun: t.questionsPerRun,
        passScore: t.passScore,
        group: band.group,
        stage: band.stage,
        label: `${band.label} (${t.name})`,
        subtitle: band.subtitle
      });
    });
  });

  // Championship Hard Mode Vault: All-Eras Hard Mix (190 Exclusive Hard Questions)
  MODES.push({
    id: "HARD-MODE",
    bandId: "HARD-MODE",
    bandLabel: "City of Champions Mix",
    team: "MIX",
    decade: "ALL",
    pool: "hard",
    tier: "encore",
    tierName: "Championship",
    difficulty: "hard",
    questionsPerRun: 20,
    passScore: 14,
    group: "hard",
    stage: "steelers",
    label: "Championship Vault: All-Eras Hard Mix",
    subtitle: "190 Deep-Cut Questions Across All 19 Pittsburgh & PA Eras"
  });

  const BAND_MODES = MODES.filter((m) => m.pool === "band");
  const EASY_MODES = MODES.filter((m) => m.tier === "easy");

  const GROUP_BANDS = {
    favorite: BANDS.filter((b) => b.group === "favorite"),
    pirates:  BANDS.filter((b) => b.group === "pirates"),
    pens:     BANDS.filter((b) => b.group === "pens"),
    pitt:     BANDS.filter((b) => b.group === "pitt"),
    psu:      BANDS.filter((b) => b.group === "psu")
  };

  const TEAM_NAMES = {};
  const TEAM_SUBS = {};
  const TEAM_THEME_MAP = {};
  const STAGE_LOGOS = {
    steelers: "images/logo-steelers.svg",
    pirates:  "images/logo-pirates.svg",
    pens:     "images/logo-penguins.svg",
    pitt:     "images/logo-pitt.svg",
    psu:      "images/logo-pennstate.svg"
  };

  BANDS.forEach((b) => {
    TEAM_NAMES[b.id] = b.label;
    TEAM_SUBS[b.id] = b.decade;
    TEAM_THEME_MAP[b.id] = b.stage;
  });

  const CATEGORY_LABELS = {
    "hits-icons": "Easy • Legends & Icons",
    "albums-history": "Medium • Seasons & History",
    "deep-cuts": "Hard • Deep Cuts"
  };

  const LETTERS = ["A", "B", "C", "D"];

  // =========================================================================
  // 3. STATE & STORAGE
  // =========================================================================
  function createDefaultSave() {
    return {
      version: 2,
      bestScores: {},
      seenByMode: {},
      totalCorrect: 0,
      totalAnswered: 0,
      bestStreak: 0,
      devUnlocked: false,
      soundEnabled: true,
      snowBaseIntensity: 1.0,
      onFire: false,
      onFireTeam: "MIX",
      seenOnFireTutorial: false
    };
  }

  function sanitizeSeenByMode(raw) {
    const clean = {};
    if (!raw || typeof raw !== "object") return clean;
    for (const [k, list] of Object.entries(raw)) {
      if (Array.isArray(list)) {
        clean[k] = list.filter((id) => typeof id === "string").slice(-150);
      }
    }
    return clean;
  }

  function loadSave() {
    try {
      const raw = window.localStorage.getItem(CONFIG.storageKey);
      if (!raw) return createDefaultSave();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return createDefaultSave();
      const parsedSnow = Number(parsed.snowBaseIntensity);
      const parsedCorrect = Number(parsed.totalCorrect);
      const parsedAnswered = Number(parsed.totalAnswered);
      const parsedStreak = Number(parsed.bestStreak);
      const validTeams = new Set([...BANDS.map((b) => b.id), "MIX"]);
      return {
        version: 2,
        bestScores: parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {},
        seenByMode: sanitizeSeenByMode(parsed.seenByMode),
        totalCorrect: Number.isFinite(parsedCorrect) && parsedCorrect >= 0 ? Math.floor(parsedCorrect) : 0,
        totalAnswered: Number.isFinite(parsedAnswered) && parsedAnswered >= 0 ? Math.floor(parsedAnswered) : 0,
        bestStreak: Number.isFinite(parsedStreak) && parsedStreak >= 0 ? Math.floor(parsedStreak) : 0,
        devUnlocked: Boolean(parsed.devUnlocked),
        soundEnabled: parsed.soundEnabled !== false,
        snowBaseIntensity: Number.isFinite(parsedSnow) && parsedSnow >= 1.0 ? parsedSnow : 1.0,
        onFire: Boolean(parsed.onFire),
        onFireTeam: validTeams.has(parsed.onFireTeam) ? parsed.onFireTeam : "MIX",
        seenOnFireTutorial: Boolean(parsed.seenOnFireTutorial)
      };
    } catch {
      return createDefaultSave();
    }
  }

  function persistSave() {
    try {
      window.localStorage.setItem(CONFIG.storageKey, JSON.stringify(save));
    } catch {}
  }

  let save = loadSave();

  const urlParams = new URLSearchParams(window.location.search);
  const urlOpenDebug = urlParams.get("debug") === "1";
  if (urlParams.get("dev") === "1") {
    save.devUnlocked = true;
    persistSave();
  }

  let activeRun = null;
  let titleTapCount = 0;
  let titleTapTimer = null;
  let toastTimer = null;
  let audioCtx = null;
  let cheatInfiniteLifelines = false;
  let cheatPatriotsSnow20x = false;
  let cheatForceChristmas = false;
  let isHeatingUp = false;
  let lightsShattered = false;
  let onFireModalLocked = false;
  let onFireModalTimer = null;
  let cheatKeyBuffer = "";
  let liveSnowIntensity = save.snowBaseIntensity;
  let cheatLockerUnlock = false;
  let cardOpening = false;
  let quipDebugCursor = 0;
  let lockerState = {
    eraId: "STEELERS-70S",
    rows: [0, 0],
    withAngel: true,
    autoJam: true
  };

  // =========================================================================
  // 4. DOM REFERENCES
  // =========================================================================
  const el = {
    screens: {
      card: document.getElementById("screen-card"),
      hub: document.getElementById("screen-hub"),
      game: document.getElementById("screen-game"),
      results: document.getElementById("screen-results")
    },
    cardEnvelope: document.getElementById("card-envelope"),
    cardFront: document.querySelector(".card-front"),
    cardInside: document.getElementById("card-inside"),
    cardCoverImg: document.getElementById("card-cover-img"),
    cardAngelSprite: document.getElementById("card-angel-sprite"),
    cardTo: document.getElementById("card-to"),
    cardMessage: document.getElementById("card-message"),
    cardFrom: document.getElementById("card-from"),
    btnOpenCard: document.getElementById("btn-open-card"),
    btnEnterGame: document.getElementById("btn-enter-game"),

    hubTitle: document.getElementById("hub-title"),
    devBadge: document.getElementById("dev-badge"),
    cheatBadgeHub: document.getElementById("cheat-badge-hub"),
    cheatBadgeGame: document.getElementById("cheat-badge-game"),
    patriotsBadgeHub: document.getElementById("patriots-badge-hub"),
    patriotsBadgeGame: document.getElementById("patriots-badge-game"),
    fireBadgeHub: document.getElementById("fire-badge-hub"),
    fireBadgeGame: document.getElementById("fire-badge-game"),
    xmasBadgeHub: document.getElementById("xmas-badge-hub"),
    xmasBadgeGame: document.getElementById("xmas-badge-game"),
    progressPanel: document.getElementById("progress-panel"),
    overallProgressLabel: document.getElementById("overall-progress-label"),
    overallProgressText: document.getElementById("overall-progress-text"),
    overallProgressBar: document.getElementById("overall-progress-bar"),
    hubLifetimeStats: document.getElementById("hub-lifetime-stats"),
    hubStatCorrect: document.getElementById("hub-stat-correct"),
    hubStatStreak: document.getElementById("hub-stat-streak"),
    hubStatChampion: document.getElementById("hub-stat-champion"),
    btnChampionNote: document.getElementById("btn-champion-note"),
    resumeRunBanner: document.getElementById("resume-run-banner"),
    resumeRunTitle: document.getElementById("resume-run-title"),
    resumeRunMeta: document.getElementById("resume-run-meta"),
    btnResumeRun: document.getElementById("btn-resume-run"),
    btnDiscardRun: document.getElementById("btn-discard-run"),
    btnLockerRoom: document.getElementById("btn-locker-room"),
    favoriteTrack: document.getElementById("favorite-track"),
    piratesTrack: document.getElementById("pirates-track"),
    pensTrack: document.getElementById("pens-track"),
    pittTrack: document.getElementById("pitt-track"),
    psuTrack: document.getElementById("psu-track"),
    hardModeTopSlot: document.getElementById("hard-mode-top-slot"),
    hardModeSlot: document.getElementById("hard-mode-slot"),
    btnSoundToggle: document.getElementById("btn-sound-toggle"),
    btnBackup: document.getElementById("btn-backup"),
    btnBackToCard: document.getElementById("btn-back-to-card"),
    btnResetProgress: document.getElementById("btn-reset-progress"),

    btnQuitGame: document.getElementById("btn-quit-game"),
    btnQuitGameMobile: document.getElementById("btn-quit-game-mobile"),
    btnGameSound: document.getElementById("btn-game-sound"),
    hudTeamLogo: document.getElementById("hud-team-logo"),
    gameModeBadge: document.getElementById("game-mode-badge"),
    gameStreakPill: document.getElementById("game-streak-pill"),
    gameScoreBox: document.getElementById("game-score-box"),
    gameScoreText: document.getElementById("game-score-text"),
    gameProgressText: document.getElementById("game-progress-text"),
    gameClinchText: document.getElementById("game-clinch-text"),
    gameProgressBar: document.getElementById("game-progress-bar"),
    gameDotsStrip: document.getElementById("game-dots-strip"),
    llFifty: document.getElementById("ll-fifty"),
    llDouble: document.getElementById("ll-double"),
    llSwap: document.getElementById("ll-swap"),
    llHailMary: document.getElementById("ll-hailmary"),
    questionCard: document.getElementById("question-card"),
    qHailMaryBanner: document.getElementById("q-hailmary-banner"),
    qTeamBadge: document.getElementById("q-team-badge"),
    qCategoryBadge: document.getElementById("q-category-badge"),
    qSpriteStage: document.getElementById("q-sprite-stage"),
    stageLightsRig: document.getElementById("stage-lights-rig"),
    qSpriteCrew: document.getElementById("q-sprite-crew"),
    qSpriteCaption: document.getElementById("q-sprite-caption"),
    qText: document.getElementById("q-text"),
    optionsGrid: document.getElementById("options-grid"),
    feedbackBanner: document.getElementById("feedback-banner"),
    btnNextQuestion: document.getElementById("btn-next-question"),

    resultsCard: document.getElementById("results-card"),
    resultsSpriteCrew: document.getElementById("results-sprite-crew"),
    resultsJamCaption: document.getElementById("results-jam-caption"),
    resultsTrophy: document.getElementById("results-trophy"),
    resultsHeading: document.getElementById("results-heading"),
    resultsSubtext: document.getElementById("results-subtext"),
    resultsUnlockBanner: document.getElementById("results-unlock-banner"),
    btnResultsChampionNote: document.getElementById("btn-results-champion-note"),
    resultsTeamBreakdown: document.getElementById("results-team-breakdown"),
    resultsTeamGrid: document.getElementById("results-team-grid"),
    resScore: document.getElementById("res-score"),
    resAccuracy: document.getElementById("res-accuracy"),
    resStreak: document.getElementById("res-streak"),
    resBest: document.getElementById("res-best"),
    btnNextDecade: document.getElementById("btn-next-decade"),
    btnPlayAgain: document.getElementById("btn-play-again"),
    btnShareScore: document.getElementById("btn-share-score"),
    btnResultsHub: document.getElementById("btn-results-hub"),
    missedSection: document.getElementById("missed-section"),
    missedList: document.getElementById("missed-list"),

    modalOnFire: document.getElementById("modal-on-fire"),
    btnCloseOnFire: document.getElementById("btn-close-on-fire"),
    modalLocker: document.getElementById("modal-locker"),
    btnCloseLocker: document.getElementById("btn-close-locker"),
    lockerEraTabs: document.getElementById("locker-era-tabs"),
    lockerLockedView: document.getElementById("locker-locked-view"),
    lockerLockedMsg: document.getElementById("locker-locked-msg"),
    lockerStageView: document.getElementById("locker-stage-view"),
    lockerStageEra: document.getElementById("locker-stage-era"),
    lockerAutoJamWrap: document.getElementById("locker-autojam-wrap"),
    chkLockerAutoJam: document.getElementById("chk-locker-autojam"),
    lockerAngelWrap: document.getElementById("locker-angel-wrap"),
    chkLockerAngel: document.getElementById("chk-locker-angel"),
    btnLockerRandom: document.getElementById("btn-locker-random"),
    lockerCrewStage: document.getElementById("locker-crew-stage"),
    lockerCaption: document.getElementById("locker-caption"),
    lockerControls: document.getElementById("locker-controls"),
    modalChampion: document.getElementById("modal-champion"),
    championNoteBody: document.getElementById("champion-note-body"),
    championNoteSig: document.getElementById("champion-note-sig"),
    btnCloseChampion: document.getElementById("btn-close-champion"),
    modalDebug: document.getElementById("modal-debug"),
    btnCloseDebug: document.getElementById("btn-close-debug"),
    debugCheatsGrid: document.getElementById("debug-cheats-grid"),
    modalBackup: document.getElementById("modal-backup"),
    btnCloseBackup: document.getElementById("btn-close-backup"),
    backupExportInput: document.getElementById("backup-export-input"),
    btnCopyBackup: document.getElementById("btn-copy-backup"),
    backupImportInput: document.getElementById("backup-import-input"),
    btnImportBackup: document.getElementById("btn-import-backup"),
    backupStatus: document.getElementById("backup-status"),
    toast: document.getElementById("toast"),
    gameBgWatermark: document.getElementById("game-bg-watermark"),
    snowCanvas: document.getElementById("snow-canvas"),
    snowPileCanvas: document.getElementById("snow-pile-canvas"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    shatterCanvas: document.getElementById("shatter-canvas")
  };

  // =========================================================================
  // 5. QUESTION BANK & 52-SHEET CHIBI BAND SPRITE ENGINE
  // =========================================================================
  function getAllQuestions() {
    return Array.isArray(window.TRIVIA_BANK) ? window.TRIVIA_BANK : [];
  }

  function getPoolForMode(mode) {
    const all = getAllQuestions();
    if (mode.pool === "hard") {
      return all.filter((q) => q && q.pool === "hard");
    }
    return all.filter(
      (q) => q && q.team === mode.bandId && q.difficulty === mode.difficulty
    );
  }

  function getSwapFallbackPool(mode, excludeIds) {
    const all = getAllQuestions();
    if (mode.pool === "hard") return [];
    // Adjacent difficulty from the SAME band so Swap Q always works even on exact 20-Q / 10-Q tiers
    const order =
      mode.difficulty === "easy"
        ? ["medium", "hard"]
        : mode.difficulty === "medium"
          ? ["easy", "hard"]
          : ["medium", "easy"];
    const out = [];
    order.forEach((diff) => {
      const extras = shuffleArray(
        all.filter((q) => q && q.team === mode.bandId && q.difficulty === diff && !excludeIds.has(q.id))
      );
      extras.forEach((q) => out.push(cloneAndShuffleOptions(q)));
    });
    return out;
  }

  const STD_ANIMS = [
    { code: "1", title: "Ready Stance", mood: "idle" },
    { code: "2", title: "Signature Play", mood: "action" },
    { code: "3", title: "Victory Cheer", mood: "celebrate" },
    { code: "4", title: "Game Stride", mood: "action" }
  ];

  const COACH_ANIMS = [
    { code: "1", title: "Sideline Focus", mood: "idle" },
    { code: "2", title: "Call the Play", mood: "action" },
    { code: "3", title: "Win Celebration", mood: "celebrate" },
    { code: "4", title: "Sideline Walk", mood: "action" }
  ];

  const REF_ANIMS = [
    { code: "1", title: "Blow Whistle", mood: "idle" },
    { code: "2", title: "Flag on the Play", mood: "mad" },
    { code: "3", title: "Turf Tumble", mood: "mad" },
    { code: "4", title: "Penalty Jog", mood: "action" }
  ];

  function mkActor(key, name, isCoach = false) {
    return { key, name, role: isCoach ? "coach" : "player", anims: isCoach ? COACH_ANIMS : STD_ANIMS };
  }

  const ANGEL_ACTOR = {
    key: "uncle-rick",
    name: "Uncle Rick",
    role: "star",
    anims: [
      { code: "1", title: "Big Catch Idle", mood: "idle" },
      { code: "2", title: "Terrible Towel Spin", mood: "action" },
      { code: "3", title: "Yinzer Celebration", mood: "celebrate" },
      { code: "4", title: "Cooler Strut", mood: "action" }
    ]
  };

  const FLETCHER_ACTOR = {
    key: "angry-ref",
    name: "Angry Ref",
    role: "referee",
    anims: REF_ANIMS
  };

  const SPRITE_CREWS = {
    "STEELERS-70S": [mkActor("steelers-noll", "Chuck Noll", true), mkActor("steelers-bradshaw", "Terry Bradshaw #12")],
    "STEELERS-80S": [mkActor("steelers-noll", "Chuck Noll", true), mkActor("steelers-webster", "Mike Webster #52")],
    "STEELERS-90S": [mkActor("steelers-cowher", "Bill Cowher", true), mkActor("steelers-woodson", "Rod Woodson #26")],
    "STEELERS-00S": [mkActor("steelers-cowher", "Bill Cowher", true), mkActor("steelers-polamalu", "Troy Polamalu #43")],
    "STEELERS-10S": [mkActor("steelers-tomlin", "Mike Tomlin", true), mkActor("steelers-ben", "Ben Roethlisberger #7")],
    "PIRATES-70S":  [mkActor("pirates-murtaugh", "Danny Murtaugh", true), mkActor("pirates-clemente", "Roberto Clemente #21")],
    "PIRATES-80S":  [mkActor("pirates-leyland", "Jim Leyland", true), mkActor("pirates-parker", "Dave Parker #39")],
    "PIRATES-90S":  [mkActor("pirates-leyland", "Jim Leyland", true), mkActor("pirates-bonds", "Barry Bonds #24")],
    "PIRATES-00S":  [mkActor("pirates-mcclendon", "Lloyd McClendon", true), mkActor("pirates-bay", "Jason Bay #38")],
    "PIRATES-10S":  [mkActor("pirates-hurdle", "Clint Hurdle", true), mkActor("pirates-mccutchen", "Andrew McCutchen #22")],
    "PENS-70S":     [mkActor("pens-kelly", "Red Kelly", true), mkActor("pens-pronovost", "Jean Pronovost #19")],
    "PENS-80S":     [mkActor("pens-johnson", "Badger Bob Johnson", true), mkActor("pens-lemieux", "Mario Lemieux #66")],
    "PENS-90S":     [mkActor("pens-bowman", "Scotty Bowman", true), mkActor("pens-jagr", "Jaromír Jágr #68")],
    "PENS-00S":     [mkActor("pens-bylsma", "Dan Bylsma", true), mkActor("pens-crosby", "Sidney Crosby #87")],
    "PENS-10S":     [mkActor("pens-sullivan", "Mike Sullivan", true), mkActor("pens-crosby", "Sidney Crosby #87")],
    "PITT-70S80S":  [mkActor("pitt-majors", "Johnny Majors", true), mkActor("pitt-dorsett", "Tony Dorsett #33")],
    "PITT-00S20S":  [mkActor("pitt-narduzzi", "Pat Narduzzi", true), mkActor("pitt-donald", "Aaron Donald #97")],
    "PSU-70S90S":   [mkActor("psu-cappelletti", "John Cappelletti #22"), mkActor("psu-ham", "Jack Ham #33")],
    "PSU-00S20S":   [mkActor("psu-franklin", "James Franklin", true), mkActor("psu-barkley", "Saquon Barkley #26")],
    "HARD-MODE":    [mkActor("steelers-noll", "Chuck Noll", true), mkActor("pirates-clemente", "Clemente #21"), mkActor("pens-lemieux", "Lemieux #66"), mkActor("psu-barkley", "Barkley #26")],
    WHIPLASH:       [FLETCHER_ACTOR]
  };

  const SPRITE_ASSETS = Array.from(
    new Set([
      ...Object.values(SPRITE_CREWS).flat().map((a) => `images/sprites/${a.key}.png`),
      "images/sprites/uncle-rick.png",
      "images/sprites/angry-ref.png"
    ])
  );

  function buildVictoryJamCrew(bandId) {
    const base = (SPRITE_CREWS[bandId] || SPRITE_CREWS["STEELERS-70S"]).slice();
    const mid = Math.ceil(base.length / 2);
    base.splice(mid, 0, ANGEL_ACTOR);
    return base;
  }

  function pickRowsForCrew(crew, context = "question", prevRows = null) {
    const rows = crew.map((actor) => {
      if (actor.key === "angry-ref") {
        return context === "results-fail" ? 1 : (Math.random() < 0.65 ? 1 : 2);
      }
      if (context === "correct" || context === "results-pass") {
        return actor.key === "uncle-rick" ? 2 : (Math.random() < 0.7 ? 2 : 1);
      }
      if (context === "wrong") return 0;
      if (context === "double-dip") return 1;
      if (context === "random") return Math.floor(Math.random() * 4);
      return Math.random() < 0.5 ? 0 : 1;
    });
    if (prevRows && prevRows.length === rows.length && rows.join(",") === prevRows.join(",")) {
      rows[0] = (rows[0] + 1) % 4;
    }
    return rows;
  }

  function resolveEraIdForQuestion(q, fallbackMode) {
    if (q && SPRITE_CREWS[q.team]) return q.team;
    if (fallbackMode && SPRITE_CREWS[fallbackMode.bandId]) return fallbackMode.bandId;
    if (fallbackMode && SPRITE_CREWS[fallbackMode.id]) return fallbackMode.id;
    return "STEELERS-70S";
  }

  let activeGameSpriteState = { eraId: "STEELERS-70S", rows: [0, 1] };

  function formatCrewCaption(crew, rows) {
    if (crew.length <= 3) {
      return crew.map((a, i) => `${a.name}: ${a.anims[rows[i] || 0].title}`).join("  •  ");
    }
    return crew.map((a) => a.name).join("  •  ");
  }

  function getFullJamCycleForActor(actor) {
    if (!actor) return [1, 2];
    if (actor.key === "angry-ref") {
      // Iconic "Not Quite My Tempo" fist (x2) -> Furious yelling/pointing (no walking!)
      return [1, 1, 2];
    }
    if (actor.key === "uncle-rick") {
      // Angel Victory Jam: Jamming Out -> Encore Celebrate (zero walking!)
      return [1, 2];
    }
    if (actor.role === "drummer") {
      // Drummers: Drum Solo -> Sticks Up Celebrate (stays behind kit, zero walking!)
      return [1, 2];
    }
    // Band Musicians: Shred/Jam -> Encore Celebrate (zero walking!)
    return [1, 2];
  }

  function renderActorsIntoContainer(container, crew, rows, sizeVariant, hubCompact = false, animCycleMode = "row") {
    const actors = hubCompact && crew.length > 3 ? crew.slice(0, 3) : crew;
    const n = actors.length;

    container.textContent = "";
    container.classList.toggle("is-trio", n === 3);
    container.classList.toggle("is-band", n >= 4);

    let sizeClass = "chibi-lg";
    if (sizeVariant === "sm") {
      sizeClass = n >= 4 ? "chibi-sm-quad" : n === 3 ? "chibi-sm-trio" : "chibi-sm";
    } else if (sizeVariant === "xl") {
      if (n === 1) sizeClass = "chibi-xl-solo";
      else if (n >= 6) sizeClass = "chibi-xl-six";
      else if (n === 5) sizeClass = "chibi-xl-band";
      else if (n === 4) sizeClass = "chibi-xl-quad";
      else if (n === 3) sizeClass = "chibi-xl-trio";
      else sizeClass = "chibi-xl";
    } else {
      if (n >= 5) sizeClass = "chibi-lg-band";
      else if (n === 4) sizeClass = "chibi-lg-quad";
      else if (n === 3) sizeClass = "chibi-lg-trio";
      else sizeClass = "chibi-lg";
    }

    actors.forEach((actor, idx) => {
      const row = rows[idx] || 0;
      const sprite = document.createElement("div");
      sprite.className = `chibi-sprite ${sizeClass} sprite-${actor.key}`;
      const staticFrame = row === 1 ? 4 : row === 2 ? 4 : 0;
      sprite.dataset.spriteRow = String(row);
      sprite.dataset.spriteFrameOffset = String((idx * 2) % 10);
      sprite.dataset.staticFrame = String(staticFrame);
      if (animCycleMode === "full") {
        const cycle = getFullJamCycleForActor(actor);
        sprite.dataset.animCycle = cycle.join(",");
        // Stagger starting animation row per member so the band jams dynamically together!
        sprite.dataset.cyclePhase = String(actor.key === "angry-ref" ? 0 : idx % cycle.length);
      }
      sprite.title = `${actor.name} — ${actor.anims[row].title}`;

      if (sizeVariant === "sm") {
        container.appendChild(sprite);
      } else {
        const slot = document.createElement("div");
        slot.className = "sprite-actor-slot" + (actor.key === "uncle-rick" ? " is-angel-star" : "");
        slot.appendChild(sprite);
        container.appendChild(slot);
      }
    });

    if (spriteAnimator) spriteAnimator.syncNow();
    return { crew: actors, rows };
  }

  function buildSpriteCrewNodes(container, bandId, rows, sizeVariant, hubCompact = false, animCycleMode = "row") {
    const crew = SPRITE_CREWS[bandId] || SPRITE_CREWS["STEELERS-70S"];
    const safeRows = Array.isArray(rows) && rows.length === crew.length ? rows : pickRowsForCrew(crew, "question");
    return renderActorsIntoContainer(container, crew, safeRows, sizeVariant, hubCompact, animCycleMode);
  }

  function renderGameSidelineCrew(bandId, context = "question", resetPhase = true) {
    if (!el.qSpriteCrew) return;
    const crew = SPRITE_CREWS[bandId] || SPRITE_CREWS["STEELERS-70S"];
    const prevRows = activeGameSpriteState.eraId === bandId ? activeGameSpriteState.rows : null;
    const chosenRows = pickRowsForCrew(crew, context, prevRows);
    activeGameSpriteState = { eraId: bandId, rows: chosenRows };

    renderActorsIntoContainer(el.qSpriteCrew, crew, chosenRows, "lg", false, "row");
    if (el.qSpriteCaption) {
      el.qSpriteCaption.textContent = formatCrewCaption(crew, chosenRows);
    }
    if (resetPhase && spriteAnimator) spriteAnimator.resetStagePhase();
    window.requestAnimationFrame(aimStageLights);
  }

  function renderResultsSidelineCrew(bandId, passed, bandLabel = "") {
    if (!el.resultsSpriteCrew) return;
    if (passed) {
      const jamCrew = buildVictoryJamCrew(bandId);
      const jamRows = jamCrew.map((a, idx) => (a.key === "uncle-rick" ? 2 : (idx % 2 === 0 ? 1 : 2)));
      renderActorsIntoContainer(el.resultsSpriteCrew, jamCrew, jamRows, "xl", false, "full");
      if (el.resultsJamCaption) {
        const name = bandLabel || TEAM_NAMES[bandId] || "the All-Stars";
        el.resultsJamCaption.textContent = `VICTORY CELEBRATION: Uncle Rick Onstage With ${name}!`;
      }
    } else {
      renderActorsIntoContainer(el.resultsSpriteCrew, [FLETCHER_ACTOR], [1], "xl", false, "full");
      if (el.resultsJamCaption) {
        el.resultsJamCaption.textContent = "Angry Ref: \"Flag on the Play — 15-Yard Penalty!\"";
      }
    }
  }

  // Dynamically aim all 6 overhead spotlight housings & beams straight at the band onstage
  function aimStageLights() {
    if (!el.stageLightsRig || !el.qSpriteStage) return;
    const stageRect = el.qSpriteStage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    const crewRect = el.qSpriteCrew ? el.qSpriteCrew.getBoundingClientRect() : null;
    const bandCenterX =
      crewRect && crewRect.width > 0
        ? crewRect.left + crewRect.width * 0.5
        : stageRect.left + stageRect.width * 0.5;
    const bandCenterY =
      crewRect && crewRect.height > 0
        ? crewRect.top + crewRect.height * 0.62
        : stageRect.top + stageRect.height * 0.68;

    const rigRect = el.stageLightsRig.getBoundingClientRect();
    const spread = Math.min(
      Math.max((crewRect && crewRect.width ? crewRect.width : stageRect.width * 0.45) * 0.36, 36),
      (rigRect.width || stageRect.width) * 0.26
    );

    const banks = [
      { sel: ".bank-left",  offsets: { 1: 0.0, 2: 0.34, 3: -0.22 } },
      { sel: ".bank-right", offsets: { 1: 0.0, 2: -0.34, 3: 0.22 } }
    ];

    banks.forEach(({ sel, offsets }) => {
      const bank = el.stageLightsRig.querySelector(sel);
      if (!bank) return;
      const bankRect = bank.getBoundingClientRect();
      bank.querySelectorAll(".stage-lamp").forEach((lamp) => {
        const tier = Number(lamp.dataset.lampTier || 1);
        // Unrotated pivot coordinate (top center of lamp inside unrotated bank)
        const lx = bankRect.left + lamp.offsetLeft + lamp.offsetWidth * 0.5;
        const ly = bankRect.top + lamp.offsetTop + 4;
        const tx = bandCenterX + (offsets[tier] || 0) * spread;
        const ty = bandCenterY;
        const dx = tx - lx;
        const dy = Math.max(26, ty - ly);
        // CSS rotate(+deg) rotates downward (+Y) left (-X); so rotate(-atan2(dx, dy)) points straight at (tx, ty)
        let deg = -(Math.atan2(dx, dy) * 180) / Math.PI;
        deg = Math.max(-74, Math.min(74, deg));
        const dist = Math.hypot(dx, dy);
        const beamH = Math.round(Math.max(150, dist * 1.48));
        const beamW = Math.round(Math.max(82, Math.min(156, dist * 0.44)));

        lamp.style.setProperty("--aim-deg", `${deg.toFixed(1)}deg`);
        lamp.style.setProperty("--beam-h", `${beamH}px`);
        lamp.style.setProperty("--beam-w", `${beamW}px`);
      });
    });
  }

  // Update the 6 overhead stage spotlight bulbs (3 left + 3 right) based on current streak / On Fire!
  function updateStageHeatLights() {
    let level = 0;
    if (save.onFire || (activeRun && activeRun.streak >= 3)) {
      level = 3; // All 6 bulbs lit (3 left + 3 right)
    } else if (isHeatingUp || (activeRun && activeRun.streak === 2)) {
      level = 2; // 2 pairs lit (4 bulbs total)
    } else if (activeRun && activeRun.streak === 1) {
      level = 1; // 1st pair lit (1 bulb per side)
    }
    if (el.stageLightsRig) el.stageLightsRig.setAttribute("data-heat-level", String(level));
    if (el.qSpriteStage) el.qSpriteStage.setAttribute("data-heat-level", String(level));
    window.requestAnimationFrame(aimStageLights);
  }

  let spriteAnimator = null;

  function createSpriteAnimator() {
    const FRAMES = 10;
    const LOOPS_PER_CYCLE_ROW = 2; // 2 smooth 8-frame loops per animation row before transitioning to the next
    let totalTicks = 0;
    let lastTick = performance.now();

    function applyToSprites(root) {
      if (!root) return;
      const nodes = root.querySelectorAll(".chibi-sprite");
      nodes.forEach((node) => {
        if (!node.offsetWidth) return;
        const offset = Number(node.dataset.spriteFrameOffset || 0);
        const isTriviaScreen = Boolean(node.closest("#screen-game"));
        const staticFrame = Number(node.dataset.staticFrame || 0);

        let row = Number(node.dataset.spriteRow || 0);
        let f = staticFrame;

        if (!isTriviaScreen) {
          const cycleStr = node.dataset.animCycle;
          if (cycleStr) {
            const cycle = cycleStr.split(",").map(Number);
            const phase = Number(node.dataset.cyclePhase || 0);
            const stepLen = FRAMES * LOOPS_PER_CYCLE_ROW;
            const totalCycleTicks = cycle.length * stepLen;
            const t = (totalTicks + phase * stepLen + offset) % totalCycleTicks;
            const cycleIdx = Math.floor(t / stepLen) % cycle.length;
            row = Number.isFinite(cycle[cycleIdx]) ? cycle[cycleIdx] : row;
            f = t % FRAMES;
          } else {
            f = (totalTicks + offset) % FRAMES;
          }
        }

        const pctX = (f / (FRAMES - 1)) * 100;
        const pctY = (row / 3) * 100;
        node.style.backgroundPosition = `${pctX.toFixed(4)}% ${pctY.toFixed(4)}%`;
      });
    }

    function syncNow() {
      const activeScreen = document.querySelector(".screen.active");
      applyToSprites(activeScreen);
      if (el.modalLocker && !el.modalLocker.classList.contains("hidden")) {
        applyToSprites(el.modalLocker);
      }
    }

    function resetStagePhase() {
      applyToSprites(el.qSpriteCrew);
    }

    function tick(now) {
      const lightsState = document.body.getAttribute("data-lights-state");
      const fps = save.onFire ? 13.5 : lightsState === "heating" ? 11.5 : 10.0;
      const stepMs = 1000 / fps;
      if (now - lastTick >= stepMs) {
        lastTick = now;
        totalTicks += 1;
        syncNow();
      }
      window.requestAnimationFrame(tick);
    }

    SPRITE_ASSETS.slice(0, 14).forEach((src) => { const img = new Image(); img.src = src; });
    window.addEventListener("resize", () => { syncNow(); aimStageLights(); }, { passive: true });
    window.requestAnimationFrame(tick);
    return { syncNow, resetStagePhase };
  }

  function initSpriteAnimator() {
    spriteAnimator = createSpriteAnimator();
  }

  function getThemeForMode(mode) {
    if (!mode || mode.pool === "hard") return "hard";
    return mode.stage || "steelers";
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function cloneAndShuffleOptions(q) {
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answerIndex }));
    const mixed = shuffleArray(indexed);
    return { ...q, options: mixed.map((item) => item.text), answerIndex: mixed.findIndex((item) => item.isCorrect) };
  }

  function buildAntiRepeatDeck(mode, pool) {
    const seenList = Array.isArray(save.seenByMode[mode.id]) ? save.seenByMode[mode.id] : [];
    const seenSet = new Set(seenList);
    const unseen = shuffleArray(pool.filter((q) => !seenSet.has(q.id)));
    const seen = shuffleArray(pool.filter((q) => seenSet.has(q.id)));
    return unseen.concat(seen).map(cloneAndShuffleOptions);
  }

  function markQuestionSeen(modeId, qId, poolSize) {
    if (!qId) return;
    if (!save.seenByMode || typeof save.seenByMode !== "object") save.seenByMode = {};
    const list = Array.isArray(save.seenByMode[modeId]) ? save.seenByMode[modeId].slice() : [];
    if (!list.includes(qId)) list.push(qId);
    const cap = Math.max(5, poolSize - 3);
    save.seenByMode[modeId] = list.length >= poolSize ? list.slice(-Math.min(CONFIG.questionsPerRun, cap)) : list;
  }

  function validateQuestionBank() {
    const all = getAllQuestions();
    if (!all.length) {
      console.warn("[Pittsburgh Vault] window.TRIVIA_BANK is empty. Check data/questions.js.");
      return;
    }
    console.info(`[Uncle Rick's Pittsburgh Sports Vault v2] Loaded ${all.length} questions across ${BANDS.length} eras (3 tiers each + Championship Vault).`);
  }

  // =========================================================================
  // 6. UNLOCK & PROGRESSION LOGIC (Easy Unlocked -> Clear Easy for Med & Hard!)
  // =========================================================================
  function getModeById(modeId) {
    return MODES.find((m) => m.id === modeId) || null;
  }

  function getBestScore(modeId) {
    return Number(save.bestScores[modeId] || 0);
  }

  function isModeCleared(modeId) {
    const mode = getModeById(modeId);
    if (!mode) return false;
    return getBestScore(modeId) >= mode.passScore;
  }

  function isBandEasyCleared(bandId) {
    return isModeCleared(`${bandId}-EASY`);
  }

  function getClearedBandsCount() {
    return BANDS.filter((b) => isBandEasyCleared(b.id)).length;
  }

  function getClearedTiersCount() {
    return BAND_MODES.filter((m) => isModeCleared(m.id)).length;
  }

  function isModeUnlocked(modeId) {
    if (save.devUnlocked) return true;
    const mode = getModeById(modeId);
    if (!mode) return false;

    if (mode.pool === "hard") {
      return getClearedBandsCount() === BANDS.length;
    }
    if (mode.tier === "easy") {
      return true;
    }
    // Medium & Hard unlock when Easy is cleared for that band!
    return isBandEasyCleared(mode.bandId);
  }

  function getNextModeInTrack(mode) {
    if (mode.pool === "hard") return null;
    // Stay with the same band if Medium or Hard just unlocked and isn't cleared yet!
    if (mode.tier === "easy") {
      const med = getModeById(`${mode.bandId}-MEDIUM`);
      if (med && isModeUnlocked(med.id) && !isModeCleared(med.id)) return med;
    }
    if (mode.tier === "medium") {
      const hard = getModeById(`${mode.bandId}-HARD`);
      if (hard && isModeUnlocked(hard.id) && !isModeCleared(hard.id)) return hard;
    }
    // Otherwise suggest the next band whose Easy isn't cleared yet
    const bIdx = BANDS.findIndex((b) => b.id === mode.bandId);
    for (let offset = 1; offset < BANDS.length; offset++) {
      const candBand = BANDS[(bIdx + offset) % BANDS.length];
      const easyMode = getModeById(`${candBand.id}-EASY`);
      if (easyMode && !isModeCleared(easyMode.id)) return easyMode;
    }
    if (isModeUnlocked("HARD-MODE") && !isModeCleared("HARD-MODE")) {
      return getModeById("HARD-MODE");
    }
    // Fallback to next uncleared tier anywhere
    const anyNext = BAND_MODES.find((m) => isModeUnlocked(m.id) && !isModeCleared(m.id));
    return anyNext || null;
  }

  // =========================================================================
  // 6b. BAND-SPECIFIC ONE-LINERS & MID-ROUND AUTO-SAVE HELPERS
  // =========================================================================
  const BAND_QUIPS = {
    "STEELERS-70S":  { correct: ["Steel Curtain locked in!", "Immaculate call!", "Four rings and counting!"], wrong: ["Flag on the play.", "Mean Joe isn't smiling at that one.", "Offsides on the snap."] },
    "STEELERS-80S":  { correct: ["Iron City tough!", "Mike Webster paved the lane!", "Right through the uprights!"], wrong: ["False start.", "Lost yardage on that drive.", "Ref blew the whistle."] },
    "STEELERS-90S":  { correct: ["Blitzburgh brought the heat!", "The Bus just trucked that question!", "Cowher jaw approves!"], wrong: ["Delay of game.", "Stalled at the goal line.", "Secondary got burned."] },
    "STEELERS-00S":  { correct: ["Stairway to Six!", "Polamalu leaped the line for that one!", "Tiptoe catch in the corner!"], wrong: ["Roughing the passer.", "Dropped in the end zone.", "Yellow flag on the turf!"] },
    "STEELERS-10S":  { correct: ["Coach T approves!", "T.J. Watt strip-sack energy!", "Renegade is pumping!"], wrong: ["Holding on the offense.", "Fourth-down stop.", "Penalty on the play."] },
    "PIRATES-70S":   { correct: ["We Are Family!", "Mazeroski walk-off vibes!", "Roberto Clemente #21 magic!"], wrong: ["Called out on strikes.", "Caught at the warning track.", "Foul ball."] },
    "PIRATES-80S":   { correct: ["Raise the Jolly Roger!", "The Cobra strikes again!", "Jim Leyland tips the cap!"], wrong: ["Stranded at third.", "Balk called.", "Double play turned."] },
    "PIRATES-90S":   { correct: ["Three Rivers roaring!", "Gap shot into the alley!", "Clean swing!"], wrong: ["Picked off at first.", "Swing and a miss.", "Umpire rings him up."] },
    "PIRATES-00S":   { correct: ["North Shore fireworks!", "PNC Park classic!", "Line drive up the middle!"], wrong: ["Check-swing appeal.", "Pop-up to short.", "Caught stealing."] },
    "PIRATES-10S":   { correct: ["Buctober magic!", "102 mph Skenes heater!", "Cutch nailed it!"], wrong: ["Pitch clock violation.", "Tough curveball.", "Left on base."] },
    "PENS-70S":      { correct: ["The Igloo is rocking!", "Century Line precision!", "Top shelf!"], wrong: ["Icing on the play.", "Offsides at the blue line.", "Shot blocked."] },
    "PENS-80S":      { correct: ["Super Mario magic!", "Five goals, five ways!", "Clean breakaway!"], wrong: ["Too many men on the ice.", "Hit the post.", "Glove save."] },
    "PENS-90S":      { correct: ["It's a great day for hockey!", "Jágr salute!", "Back-to-back Cups!"], wrong: ["Tripping penalty.", "High sticking.", "Cleared out of the zone."] },
    "PENS-00S":      { correct: ["Sid & Geno perfection!", "Fleury robbery!", "Game 7 poise!"], wrong: ["Delay of game puck over glass.", "Slashing call.", "Turned over at the line."] },
    "PENS-10S":      { correct: ["HBK speed!", "Back-to-back repeat pedigree!", "Paint the corner!"], wrong: ["Interference call.", "Broken stick.", "Penalty kill needed."] },
    "PITT-70S80S":   { correct: ["Hail to Pitt!", "Tony Dorsett broke loose!", "Sugar Bowl pedigree!"], wrong: ["Turnover on downs.", "Flag in the backfield.", "Short of the sticks."] },
    "PITT-00S20S":   { correct: ["Backyard Brawl champs!", "Aaron Donald #97 pressure!", "Fake slide worked!"], wrong: ["Clipping penalty.", "Sacked in the pocket.", "Missed extra point."] },
    "PSU-70S90S":    { correct: ["We Are... Penn State!", "Linebacker U!", "Fiesta Bowl energy!"], wrong: ["Encroachment.", "Stalled at midfield.", "Ref signals penalty."] },
    "PSU-00S20S":    { correct: ["Beaver Stadium White Out shaking!", "Saquon hurdle-level athleticism!", "Block Six magic!"], wrong: ["Illegal formation.", "Fourth-and-short stop.", "Flag on the defense."] }
  };

  function getEraQuip(bandId, isCorrect) {
    const bucket = BAND_QUIPS[bandId] || BAND_QUIPS["STEELERS-70S"];
    const list = isCorrect ? bucket.correct : bucket.wrong;
    return list[Math.floor(Math.random() * list.length)];
  }

  function createEmptyTeamStats() {
    const stats = {};
    BANDS.forEach((b) => { stats[b.id] = { correct: 0, total: 0 }; });
    return stats;
  }

  function persistActiveRun() {
    if (!activeRun) return;
    try {
      const payload = {
        modeId: activeRun.mode.id,
        poolSize: activeRun.poolSize,
        questions: activeRun.questions,
        swapDeck: activeRun.swapDeck,
        currentIndex: activeRun.currentIndex,
        score: activeRun.score,
        correctCount: activeRun.correctCount,
        streak: activeRun.streak,
        maxStreak: activeRun.maxStreak,
        clinchedToastShown: activeRun.clinchedToastShown,
        tripleTimeHits: activeRun.tripleTimeHits,
        outcomeIcons: activeRun.outcomeIcons,
        dotStates: activeRun.dotStates,
        teamStats: activeRun.teamStats,
        missed: activeRun.missed,
        lifelines: activeRun.lifelines,
        qState: {
          resolved: activeRun.qState.resolved,
          eliminatedIndices: Array.from(activeRun.qState.eliminatedIndices || []),
          doubleDipArmed: activeRun.qState.doubleDipArmed,
          doubleDipUsedFirstTry: activeRun.qState.doubleDipUsedFirstTry,
          tripleTimeArmed: activeRun.qState.tripleTimeArmed
        },
        savedAt: Date.now()
      };
      window.localStorage.setItem(CONFIG.activeRunKey, JSON.stringify(payload));
    } catch {}
  }

  function clearSavedActiveRun() {
    try { window.localStorage.removeItem(CONFIG.activeRunKey); } catch {}
  }

  function loadSavedActiveRun() {
    try {
      const raw = window.localStorage.getItem(CONFIG.activeRunKey);
      if (!raw) return null;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object" || !Array.isArray(p.questions) || p.questions.length === 0) return null;
      const mode = getModeById(p.modeId);
      if (!mode) return null;
      const idx = Math.max(0, Math.min(p.questions.length - 1, Number(p.currentIndex) || 0));
      return {
        mode,
        poolSize: Number(p.poolSize) || p.questions.length,
        questions: p.questions,
        swapDeck: Array.isArray(p.swapDeck) ? p.swapDeck : [],
        currentIndex: idx,
        score: Number(p.score) || 0,
        correctCount: Number(p.correctCount) || 0,
        streak: Number(p.streak) || 0,
        maxStreak: Number(p.maxStreak) || 0,
        clinchedToastShown: Boolean(p.clinchedToastShown),
        tripleTimeHits: Number(p.tripleTimeHits) || 0,
        outcomeIcons: Array.isArray(p.outcomeIcons) ? p.outcomeIcons : [],
        dotStates: Array.isArray(p.dotStates) ? p.dotStates : new Array(p.questions.length).fill("pending"),
        teamStats: p.teamStats && typeof p.teamStats === "object" ? p.teamStats : createEmptyTeamStats(),
        missed: Array.isArray(p.missed) ? p.missed : [],
        lifelines: p.lifelines && typeof p.lifelines === "object"
          ? {
              fifty: Boolean(p.lifelines.fifty),
              doubleDip: Boolean(p.lifelines.doubleDip),
              swap: Boolean(p.lifelines.swap),
              tripleTime: Boolean(p.lifelines.tripleTime)
            }
          : { fifty: false, doubleDip: false, swap: false, tripleTime: false },
        qState: {
          resolved: Boolean(p.qState && p.qState.resolved),
          eliminatedIndices: new Set(Array.isArray(p.qState && p.qState.eliminatedIndices) ? p.qState.eliminatedIndices : []),
          doubleDipArmed: Boolean(p.qState && p.qState.doubleDipArmed),
          doubleDipUsedFirstTry: Boolean(p.qState && p.qState.doubleDipUsedFirstTry),
          tripleTimeArmed: Boolean(p.qState && p.qState.tripleTimeArmed)
        }
      };
    } catch {
      return null;
    }
  }

  // =========================================================================
  // 7. SOUND EFFECTS (Rock Guitar Chords, Whiplash Sting & NBA Jam Streak Clips)
  // =========================================================================
  function playTone(freqs, duration = 0.14, type = "sine", forcePlay = false) {
    if (!save.soundEnabled && !forcePlay) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.08, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + duration);
      });
    } catch {}
  }

  function playRockChordSound(isTripleTime = false, forcePlay = false) {
    if (!save.soundEnabled && !forcePlay) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const chord = isTripleTime
        ? [164.81, 207.65, 293.66, 392.0, 659.25]
        : [220.0, 277.18, 329.63, 440.0];
      const dur = isTripleTime ? 0.42 : 0.24;
      chord.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        const g = audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now + idx * 0.025);
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(isTripleTime ? 2400 : 1650, now);
        g.gain.setValueAtTime(0.045, now + idx * 0.025);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.025 + dur);
        osc.connect(filter);
        filter.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now + idx * 0.025);
        osc.stop(now + idx * 0.025 + dur + 0.02);
      });
    } catch {}
  }

  function playWhiplashSting(forcePlay = false) {
    if (!save.soundEnabled && !forcePlay) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const dur = 0.22;
      const sc = Math.floor(audioCtx.sampleRate * dur);
      const buf = audioCtx.createBuffer(1, sc, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < sc; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sc * 0.3));
      const noise = audioCtx.createBufferSource();
      noise.buffer = buf;
      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(2200, now);
      const ng = audioCtx.createGain();
      ng.gain.setValueAtTime(0.18, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(audioCtx.destination);
      noise.start(now);
      noise.stop(now + dur);

      [146.83, 155.56, 207.65].forEach((f) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.06, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      });
    } catch {}
  }

  function playWaxSealCrackSound(forcePlay = false) {
    if (!save.soundEnabled && !forcePlay) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const dur = 0.05;
      const sampleCount = Math.floor(audioCtx.sampleRate * dur);
      const buf = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.2));
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(1400, now);
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      src.connect(hp);
      hp.connect(g);
      g.connect(audioCtx.destination);
      src.start(now);
      src.stop(now + dur);
      playTone([587.33, 739.99, 880.0, 1174.66], 0.18, "triangle", forcePlay);
    } catch {}
  }

  function playGlassShatterSound(forcePlay = false) {
    if (!save.soundEnabled && !forcePlay) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      for (let p = 0; p < 3; p++) {
        const start = now + p * 0.085;
        const dur = 0.055;
        const sampleCount = Math.floor(audioCtx.sampleRate * dur);
        const buf = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < sampleCount; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.28));
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        const filter = audioCtx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1900 + p * 450, start);
        filter.Q.setValueAtTime(1.1, start);
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(0.22, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        src.start(start);
        src.stop(start + dur);
      }
      const tinkleFreqs = [2650, 3420, 4180, 2980, 4760, 3890, 5240];
      tinkleFreqs.forEach((freq, idx) => {
        const t = now + 0.03 + idx * 0.042 + Math.random() * 0.015;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.88, t + 0.09);
        gain.gain.setValueAtTime(0.045, t);
        gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.095);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + 0.1);
      });
    } catch {}
  }

  const sfx = {
    correct: () => playRockChordSound(false),
    tripleTimeHit: () => playRockChordSound(true),
    whiplashFail: (force = false) => playWhiplashSting(force),
    sealCrack: (force = false) => playWaxSealCrackSound(force),
    wrong: () => playTone([240, 185], 0.18, "sawtooth"),
    lifeline: () => playTone([440, 587.33], 0.12, "sine"),
    unlock: () => playTone([523.25, 659.25, 783.99, 1046.5], 0.22, "triangle"),
    cheatOn: () => playTone([587.33, 739.99, 880, 1174.66, 1479.98], 0.18, "triangle", true),
    cheatOff: () => playTone([587.33, 440, 329.63], 0.14, "sine", true),
    patriotsOn: () => playTone([392.0, 493.88, 587.33, 783.99, 987.77], 0.17, "triangle", true),
    patriotsOff: () => playTone([783.99, 587.33, 392.0], 0.14, "sine", true),
    fireOff: () => playTone([523.25, 392.0, 293.66], 0.16, "sine", true),
    xmasOn: () => playTone([659.25, 659.25, 659.25, 783.99, 523.25, 587.33, 659.25], 0.14, "triangle", true),
    restore: () => playTone([659.25, 880, 1174.66], 0.14, "triangle"),
    bulbShatter: (forcePlay = false) => playGlassShatterSound(forcePlay)
  };

  const voiceClips = {
    heatingUp: new Audio("audio/hes-heating-up.mp3"),
    onFire: new Audio("audio/hes-on-fire.mp3")
  };
  voiceClips.heatingUp.preload = "auto";
  voiceClips.onFire.preload = "auto";

  function playVoiceClip(key, forcePlay = false) {
    if (!save.soundEnabled && !forcePlay) return;
    const clip = voiceClips[key];
    if (!clip) return;
    try {
      Object.entries(voiceClips).forEach(([k, a]) => {
        if (k !== key && !a.paused) { a.pause(); a.currentTime = 0; }
      });
      clip.currentTime = 0;
      const promise = clip.play();
      if (promise && typeof promise.catch === "function") promise.catch(() => {});
    } catch {}
  }

  let audioUnlockedOnGesture = false;
  function unlockMobileAudio() {
    if (audioUnlockedOnGesture) return;
    audioUnlockedOnGesture = true;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        if (!audioCtx) audioCtx = new AudioCtx();
        if (audioCtx.state === "suspended") audioCtx.resume();
      }
      Object.values(voiceClips).forEach((clip) => { try { clip.load(); } catch {} });
    } catch {}
  }

  function syncSoundButtons() {
    const label = save.soundEnabled ? "Sound: ON" : "Sound: OFF";
    const pressed = String(save.soundEnabled);
    if (el.btnSoundToggle) { el.btnSoundToggle.textContent = label; el.btnSoundToggle.setAttribute("aria-pressed", pressed); }
    if (el.btnGameSound) { el.btnGameSound.textContent = label; el.btnGameSound.setAttribute("aria-pressed", pressed); }
  }

  function syncLightsState() {
    let state = "on";
    const shatteringNow = Boolean(xmasLightsEngine && xmasLightsEngine.isShatteringNow());
    if (lightsShattered && !shatteringNow) state = "shattered";
    else if (isHeatingUp) state = "heating";
    else if (save.onFire) state = "fire-intact";
    document.body.setAttribute("data-lights-state", state);
    updateStageHeatLights();
  }

  function repairChristmasLights() {
    lightsShattered = false;
    if (xmasLightsEngine) xmasLightsEngine.repairAll();
    syncLightsState();
  }

  function openFirstTimeOnFireModal() {
    if (!el.modalOnFire || !el.btnCloseOnFire) return;
    clearInterval(onFireModalTimer);
    let remaining = 5;
    onFireModalLocked = true;
    el.btnCloseOnFire.disabled = true;
    el.btnCloseOnFire.textContent = `Hold on, read it (${remaining}s)`;
    el.modalOnFire.classList.remove("hidden");

    onFireModalTimer = setInterval(() => {
      remaining -= 1;
      if (remaining > 0) {
        el.btnCloseOnFire.textContent = `Hold on, read it (${remaining}s)`;
      } else {
        clearInterval(onFireModalTimer);
        onFireModalTimer = null;
        onFireModalLocked = false;
        el.btnCloseOnFire.disabled = false;
        el.btnCloseOnFire.textContent = "Here we go!";
      }
    }, 1000);
  }

  function closeOnFireModal() {
    if (onFireModalLocked || !el.modalOnFire) return;
    clearInterval(onFireModalTimer);
    onFireModalTimer = null;
    el.modalOnFire.classList.add("hidden");
  }

  function applyOnFireVisuals() {
    const active = Boolean(save.onFire);
    if (active) isHeatingUp = false;
    document.documentElement.classList.toggle("is-on-fire", active);
    document.body.classList.toggle("is-on-fire", active);
    document.body.setAttribute("data-fire-team", save.onFireTeam || "MIX");
    syncLightsState();
    if (active && snowEngine) snowEngine.clearPiles(false);
    syncCheatBadges();
  }

  function setOnFire(enabled, team = null, forceShatterSound = false, suppressModal = false) {
    const becomingOnFire = Boolean(enabled) && !save.onFire;
    save.onFire = Boolean(enabled);
    if (team) save.onFireTeam = team;
    if (save.onFire) isHeatingUp = false;
    let showFirstTimePopup = false;
    if (becomingOnFire && !save.seenOnFireTutorial && !suppressModal) {
      save.seenOnFireTutorial = true;
      showFirstTimePopup = true;
    }
    persistSave();
    applyOnFireVisuals();
    if (becomingOnFire && shouldShowChristmasLights() && !lightsShattered && xmasLightsEngine) {
      xmasLightsEngine.triggerShatter(forceShatterSound);
    }
    if (showFirstTimePopup) openFirstTimeOnFireModal();
  }

  function updateGameWatermark(visible, bandTeam = "", stageTheme = "") {
    if (!el.gameBgWatermark) return;
    el.gameBgWatermark.classList.toggle("hidden", !visible);
    if (visible) {
      el.gameBgWatermark.setAttribute("data-team", bandTeam || "");
      el.gameBgWatermark.setAttribute("data-stage", stageTheme || "steelers");
    } else {
      el.gameBgWatermark.setAttribute("data-team", "");
      el.gameBgWatermark.setAttribute("data-stage", "");
    }
  }

  // =========================================================================
  // 8. SCREEN NAVIGATION & RENDERING (3-TIER BAND CARDS ON HUB!)
  // =========================================================================
  function showScreen(name, theme = "xmas") {
    Object.entries(el.screens).forEach(([key, node]) => {
      node.classList.toggle("active", key === name);
    });
    document.documentElement.setAttribute("data-theme", theme);
    document.body.setAttribute("data-theme", theme);
    if (name !== "game" && name !== "results") {
      updateGameWatermark(false);
      if (lightsShattered) repairChristmasLights();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (snowEngine) snowEngine.clearPiles(false);
    if (xmasLightsEngine) window.requestAnimationFrame(() => xmasLightsEngine.refresh());
    if (spriteAnimator) window.requestAnimationFrame(() => spriteAnimator.syncNow());
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add("hidden"), 2900);
  }

  function initCard() {
    el.cardTo.textContent = CONFIG.greeting;
    el.cardMessage.textContent = "";
    CONFIG.messageParagraphs.forEach((line) => {
      const p = document.createElement("p");
      p.textContent = line;
      el.cardMessage.appendChild(p);
    });
    el.cardFrom.textContent = CONFIG.signature;
    if (el.cardAngelSprite) renderActorsIntoContainer(el.cardAngelSprite, [ANGEL_ACTOR], [1], "lg", false, "full");
    if (CONFIG.coverImagePath) {
      el.cardCoverImg.src = CONFIG.coverImagePath;
      el.cardCoverImg.classList.remove("hidden");
    }
    if (el.championNoteBody) {
      el.championNoteBody.textContent = "";
      CONFIG.championNoteParagraphs.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        el.championNoteBody.appendChild(p);
      });
    }
    if (el.championNoteSig) el.championNoteSig.textContent = CONFIG.signature;
  }

  let cardUnfoldCleanTimer = null;

  function resetCardCoverVisuals(shimmer = false) {
    cardOpening = false;
    clearTimeout(cardUnfoldCleanTimer);
    el.cardFront.classList.remove("hidden", "is-folding-out");
    el.cardInside.classList.add("hidden");
    el.cardInside.classList.remove("is-unfolding");
    if (el.btnOpenCard) {
      el.btnOpenCard.classList.remove("is-cracking", "is-shimmer");
      if (shimmer) { void el.btnOpenCard.offsetWidth; el.btnOpenCard.classList.add("is-shimmer"); }
    }
  }

  function triggerCardBookOpen() {
    if (cardOpening) return;
    cardOpening = true;
    clearTimeout(cardUnfoldCleanTimer);
    unlockMobileAudio();
    sfx.sealCrack();
    if (el.btnOpenCard) {
      el.btnOpenCard.classList.remove("is-shimmer");
      el.btnOpenCard.classList.add("is-cracking");
    }

    setTimeout(() => el.cardFront.classList.add("is-folding-out"), 140);
    setTimeout(() => {
      el.cardFront.classList.add("hidden");
      el.cardFront.classList.remove("is-folding-out");
      el.cardInside.classList.remove("hidden", "is-unfolding");
      void el.cardInside.offsetWidth;
      el.cardInside.classList.add("is-unfolding");
      cardOpening = false;
      if (xmasLightsEngine) window.requestAnimationFrame(() => xmasLightsEngine.refresh());
      if (spriteAnimator) window.requestAnimationFrame(() => spriteAnimator.syncNow());
      cardUnfoldCleanTimer = setTimeout(() => {
        el.cardInside.classList.remove("is-unfolding");
        if (xmasLightsEngine) window.requestAnimationFrame(() => xmasLightsEngine.refresh());
      }, 500);
    }, 500);
  }

  function openChampionNoteModal(withConfetti = true) {
    if (!el.modalChampion) return;
    el.modalChampion.classList.remove("hidden");
    sfx.unlock();
    if (withConfetti) launchConfetti();
  }

  function closeChampionNoteModal() {
    if (!el.modalChampion) return;
    el.modalChampion.classList.add("hidden");
  }

  // --- Backstage Green Room ---
  function isLockerEraUnlocked(bandId) {
    if (bandId === "WHIPLASH") return true;
    return cheatLockerUnlock || save.devUnlocked || isBandEasyCleared(bandId);
  }

  function getLockerCrew(bandId, withAngel) {
    if (bandId === "WHIPLASH") return [FLETCHER_ACTOR];
    return withAngel ? buildVictoryJamCrew(bandId) : (SPRITE_CREWS[bandId] || SPRITE_CREWS["STEELERS-70S"]);
  }

  function renderLockerRoom() {
    if (!el.modalLocker) return;
    const tabs = [
      ...BANDS.map((b) => ({ id: b.id, label: b.label })),
      { id: "WHIPLASH", label: "Angry Ref (Fail)" }
    ];
    if (!tabs.some((t) => t.id === lockerState.eraId)) lockerState.eraId = tabs[0].id;

    el.lockerEraTabs.textContent = "";
    tabs.forEach((t) => {
      const unlocked = isLockerEraUnlocked(t.id);
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "locker-tab" + (t.id === lockerState.eraId ? " active" : "") + (unlocked ? "" : " is-locked");
      tab.textContent = (unlocked ? "" : "🔒 ") + t.label;
      tab.addEventListener("click", () => {
        lockerState.eraId = t.id;
        const crew = getLockerCrew(t.id, lockerState.withAngel);
        lockerState.rows = pickRowsForCrew(crew, t.id === "WHIPLASH" ? "results-fail" : "results-pass");
        renderLockerRoom();
      });
      el.lockerEraTabs.appendChild(tab);
    });

    const activeTab = tabs.find((t) => t.id === lockerState.eraId) || tabs[0];
    const unlocked = isLockerEraUnlocked(activeTab.id);
    el.lockerLockedView.classList.toggle("hidden", unlocked);
    el.lockerStageView.classList.toggle("hidden", !unlocked);

    if (!unlocked) {
      el.lockerLockedMsg.textContent = `Clear Easy (14+) on ${activeTab.label} to unlock its animated duo in the Locker Room.`;
      return;
    }

    const isWhiplash = activeTab.id === "WHIPLASH";
    if (el.lockerAngelWrap) el.lockerAngelWrap.classList.toggle("hidden", isWhiplash);
    if (el.chkLockerAngel) el.chkLockerAngel.checked = lockerState.withAngel;
    if (el.chkLockerAutoJam) el.chkLockerAutoJam.checked = lockerState.autoJam;

    const crew = getLockerCrew(activeTab.id, lockerState.withAngel);
    if (!Array.isArray(lockerState.rows) || lockerState.rows.length !== crew.length) {
      lockerState.rows = pickRowsForCrew(crew, isWhiplash ? "results-fail" : "results-pass");
    }

    el.lockerStageEra.textContent = isWhiplash
      ? "Angry Ref (Penalty Flag)"
      : lockerState.withAngel
        ? `Uncle Rick Celebrating w/ ${activeTab.label}`
        : activeTab.label;

    renderActorsIntoContainer(el.lockerCrewStage, crew, lockerState.rows, "xl", false, lockerState.autoJam ? "full" : "row");
    el.lockerCaption.textContent = lockerState.autoJam
      ? `${crew.map((a) => a.name).join("  •  ")}  (Full Animation Cycle)`
      : formatCrewCaption(crew, lockerState.rows);

    el.lockerControls.textContent = "";
    crew.forEach((actor, actorIdx) => {
      const group = document.createElement("div");
      group.className = "locker-actor-group";
      const lbl = document.createElement("div");
      lbl.className = "locker-actor-label";
      lbl.textContent = actor.name;
      group.appendChild(lbl);
      const grid = document.createElement("div");
      grid.className = "locker-anim-grid";
      actor.anims.forEach((anim, rowIdx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "locker-anim-btn" + (lockerState.rows[actorIdx] === rowIdx ? " active" : "");
        b.textContent = anim.title;
        b.addEventListener("click", () => {
          lockerState.autoJam = false;
          lockerState.rows[actorIdx] = rowIdx;
          sfx.lifeline();
          renderLockerRoom();
        });
        grid.appendChild(b);
      });
      group.appendChild(grid);
      el.lockerControls.appendChild(group);
    });

    if (spriteAnimator) spriteAnimator.syncNow();
  }

  function openLockerRoom(preferredBandId = null) {
    if (!el.modalLocker) return;
    if (preferredBandId && (SPRITE_CREWS[preferredBandId] || preferredBandId === "WHIPLASH")) {
      lockerState.eraId = preferredBandId;
    } else {
      const firstUnlocked = BANDS.find((b) => isLockerEraUnlocked(b.id));
      lockerState.eraId = firstUnlocked ? firstUnlocked.id : "STEELERS-70S";
    }
    const crew = getLockerCrew(lockerState.eraId, lockerState.withAngel);
    lockerState.rows = pickRowsForCrew(crew, lockerState.eraId === "WHIPLASH" ? "results-fail" : "results-pass");
    el.modalLocker.classList.remove("hidden");
    renderLockerRoom();
  }

  function closeLockerRoom() {
    if (!el.modalLocker) return;
    el.modalLocker.classList.add("hidden");
  }

  function createLockSvg() {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "hard-lock-icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "24");
    svg.setAttribute("height", "24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const rect = document.createElementNS(svgNS, "rect");
    rect.setAttribute("x", "5"); rect.setAttribute("y", "11"); rect.setAttribute("width", "14"); rect.setAttribute("height", "10"); rect.setAttribute("rx", "2");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", "M8 11V7a4 4 0 0 1 8 0v4");
    svg.appendChild(rect);
    svg.appendChild(path);
    return svg;
  }

  // Build 1 Band Card containing its animated chibi crew + 3 colored buttons (Green Easy, Yellow Medium, Red Hard)
  function buildBandCard(band) {
    const tiers = [
      getModeById(`${band.id}-EASY`),
      getModeById(`${band.id}-MEDIUM`),
      getModeById(`${band.id}-HARD`)
    ];
    const clearedTierCount = tiers.filter((m) => isModeCleared(m.id)).length;
    const easyCleared = isBandEasyCleared(band.id);

    const card = document.createElement("div");
    card.className = "band-card";
    if (clearedTierCount === 3) card.classList.add("is-band-all-cleared");
    else if (easyCleared) card.classList.add("is-band-cleared");

    // Top bar: Decade pill + Tiers Cleared badge
    const head = document.createElement("div");
    head.className = "band-card-head";

    const pill = document.createElement("span");
    pill.className = "band-card-era-pill";
    pill.textContent = "50 Qs";

    const badge = document.createElement("span");
    badge.className = "band-tier-count";
    badge.textContent = clearedTierCount === 3 ? "3 / 3 ★" : `${clearedTierCount} / 3`;

    head.appendChild(pill);
    head.appendChild(badge);
    card.appendChild(head);

    // Centered Sprites + Clean Era Title & Subtitle (Eugene .track-card layout)
    const body = document.createElement("div");
    body.className = "band-card-body";

    const spriteBox = document.createElement("div");
    spriteBox.className = "sprite-crew-box";
    spriteBox.setAttribute("aria-hidden", "true");
    const crew = SPRITE_CREWS[band.id] || SPRITE_CREWS["STEELERS-70S"];
    const hubRows = crew.map((_, idx) => (idx % 2 === 0 ? 1 : 0));
    buildSpriteCrewNodes(spriteBox, band.id, hubRows, "sm", true);
    body.appendChild(spriteBox);

    const info = document.createElement("div");
    info.className = "decade-card-main";
    const title = document.createElement("span");
    title.className = "decade-card-title";
    title.textContent = band.label;
    const meta = document.createElement("span");
    meta.className = "decade-card-meta";
    meta.textContent = band.subtitle;
    info.appendChild(title);
    info.appendChild(meta);
    body.appendChild(info);

    card.appendChild(body);

    // Bottom row: 3 Colored Tier Buttons (Green = Easy, Yellow = Medium, Red = Hard)
    const btnRow = document.createElement("div");
    btnRow.className = "band-tier-row";

    tiers.forEach((mode) => {
      const unlocked = isModeUnlocked(mode.id);
      const cleared = isModeCleared(mode.id);
      const best = getBestScore(mode.id);
      const maxNormal = mode.questionsPerRun;
      const maxClean = maxNormal + (CONFIG.tripleTimePoints - 1);

      const tBtn = document.createElement("button");
      tBtn.type = "button";
      tBtn.className = `tier-btn tier-btn-${mode.tier}`;
      if (!unlocked) {
        tBtn.classList.add("is-locked");
        tBtn.disabled = true;
        tBtn.title = `Clear ${band.label} Easy (14+) to unlock ${mode.tierName}`;
      } else {
        if (cleared) tBtn.classList.add("is-cleared");
        if (best > maxClean) tBtn.classList.add("is-cheated");
        else if (best >= maxNormal) tBtn.classList.add("is-perfect");
        tBtn.title = `Play ${band.label} — ${mode.tierName} (${maxNormal} Qs, need ${mode.passScore}+ to clear)`;
      }

      const nameEl = document.createElement("span");
      nameEl.className = "tier-btn-name";
      nameEl.textContent = unlocked ? mode.tierName : `🔒 ${mode.tierName}`;

      const scoreEl = document.createElement("span");
      scoreEl.className = "tier-btn-score";
      if (!unlocked) {
        scoreEl.textContent = "Clear Easy";
      } else if (best > maxClean) {
        scoreEl.textContent = "CHEATED";
      } else if (best === maxClean) {
        scoreEl.textContent = `${maxNormal}+2 ★`;
      } else if (best >= maxNormal) {
        scoreEl.textContent = `★ ${best}/${maxNormal}`;
      } else if (cleared) {
        scoreEl.textContent = `✓ ${best}/${maxNormal}`;
      } else if (best > 0) {
        scoreEl.textContent = `${best}/${mode.passScore}`;
      } else {
        scoreEl.textContent = `${maxNormal} Qs`;
      }

      tBtn.appendChild(nameEl);
      tBtn.appendChild(scoreEl);
      if (unlocked) {
        tBtn.addEventListener("click", () => startRun(mode.id));
      }
      btnRow.appendChild(tBtn);
    });

    card.appendChild(btnRow);
    return card;
  }

  // Build the bottom Mystery / Unlocked Encore Vault bar
  function buildEncoreCard(mode) {
    const unlocked = isModeUnlocked(mode.id);
    const cleared = isModeCleared(mode.id);
    const best = getBestScore(mode.id);
    const poolCount = getPoolForMode(mode).length;
    const maxNormal = mode.questionsPerRun;
    const maxClean = maxNormal + (CONFIG.tripleTimePoints - 1);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "decade-card hard-mode-card";
    if (cleared) btn.classList.add("cleared");
    if (!unlocked) {
      btn.classList.add("locked");
      btn.disabled = true;
      const wrap = document.createElement("div");
      wrap.className = "hard-lock-wrap";
      wrap.appendChild(createLockSvg());
      const left = document.createElement("div");
      left.className = "decade-card-main";
      const title = document.createElement("span");
      title.className = "decade-card-title";
      title.textContent = "???";
      const meta = document.createElement("span");
      meta.className = "decade-card-meta";
      meta.textContent = `Clear Easy (14+) on all ${BANDS.length} eras to unlock the Championship Vault`;
      left.appendChild(title);
      left.appendChild(meta);
      wrap.appendChild(left);
      const right = document.createElement("div");
      right.className = "decade-card-right score-locked";
      right.textContent = `Locked (${getClearedBandsCount()} / ${BANDS.length})`;
      btn.appendChild(wrap);
      btn.appendChild(right);
      return btn;
    }

    const leftWrap = document.createElement("div");
    leftWrap.className = "decade-card-left-wrap";
    const spriteBox = document.createElement("div");
    spriteBox.className = "sprite-crew-box";
    spriteBox.setAttribute("aria-hidden", "true");
    buildSpriteCrewNodes(spriteBox, "HARD-MODE", [1, 2, 1, 2], "sm", true);
    leftWrap.appendChild(spriteBox);

    const left = document.createElement("div");
    left.className = "decade-card-main";
    const title = document.createElement("span");
    title.className = "decade-card-title";
    title.textContent = mode.label;
    const meta = document.createElement("span");
    meta.className = "decade-card-meta";
    meta.textContent = mode.subtitle;
    left.appendChild(title);
    left.appendChild(meta);
    leftWrap.appendChild(left);

    const right = document.createElement("div");
    right.className = "decade-card-right";
    const pill = document.createElement("span");
    if (best > maxClean) {
      btn.classList.add("tier-cheated");
      pill.className = "score-pill score-pill-cheated";
      pill.textContent = "CHEATED";
    } else if (best === maxClean) {
      btn.classList.add("tier-andone");
      pill.className = "score-pill score-pill-andone";
      pill.textContent = "20 + 2 (3x)";
    } else if (best >= maxNormal) {
      btn.classList.add("tier-perfect");
      pill.className = "score-pill score-pill-perfect";
      pill.textContent = best === 21 ? "21 pts ★" : "Perfect";
    } else {
      pill.className = "hard-play-pill";
      pill.textContent = cleared ? `✓ Cleared • Best ${best}` : best > 0 ? `Best ${best} • Play →` : "Play →";
    }
    right.appendChild(pill);
    btn.appendChild(leftWrap);
    btn.appendChild(right);
    btn.addEventListener("click", () => startRun(mode.id));
    return btn;
  }

  function renderHub() {
    const clearedBands = getClearedBandsCount();
    const clearedTiers = getClearedTiersCount();
    const totalBands = BANDS.length;
    const totalTiers = BAND_MODES.length;
    const hardUnlocked = isModeUnlocked("HARD-MODE");
    const hardCleared = isModeCleared("HARD-MODE");
    const grandChampion = clearedBands === totalBands && hardCleared;
    const pct = grandChampion ? 100 : Math.round((clearedBands / totalBands) * 100);

    if (grandChampion) {
      el.overallProgressLabel.textContent = "City of Champions: All 19 Eras + Championship Vault Cleared!";
      el.overallProgressText.textContent = `${clearedTiers} / ${totalTiers} Tiers • Championship Vault ✓`;
    } else {
      el.overallProgressLabel.textContent = hardUnlocked ? "Road to Championship Vault" : "Road to ???";
      el.overallProgressText.textContent = `${clearedBands} / ${totalBands} Eras Cleared (${clearedTiers}/${totalTiers} Tiers)`;
    }
    el.overallProgressBar.style.width = `${pct}%`;
    if (el.progressPanel) el.progressPanel.classList.toggle("is-grand-champion", grandChampion);

    if (el.hubLifetimeStats) {
      const showStats = save.totalAnswered > 0 || save.bestStreak > 0 || grandChampion;
      el.hubLifetimeStats.classList.toggle("hidden", !showStats);
      if (el.hubStatCorrect) {
        const acc = save.totalAnswered > 0 ? Math.round((save.totalCorrect / save.totalAnswered) * 100) : 0;
        el.hubStatCorrect.textContent = save.totalAnswered > 0 ? `Lifetime: ${save.totalCorrect}/${save.totalAnswered} (${acc}%)` : "Lifetime: 0 Qs";
      }
      if (el.hubStatStreak) el.hubStatStreak.textContent = `Best Streak: ${save.bestStreak}`;
      if (el.hubStatChampion) el.hubStatChampion.classList.toggle("hidden", !grandChampion);
      if (el.btnChampionNote) el.btnChampionNote.classList.toggle("hidden", !grandChampion);
    }

    if (el.btnLockerRoom) {
      const unlockedCrews = BANDS.filter((b) => isLockerEraUnlocked(b.id)).length;
      el.btnLockerRoom.textContent = `Locker Room (${unlockedCrews}/${BANDS.length})`;
    }

    const savedRun = loadSavedActiveRun();
    if (el.resumeRunBanner) {
      if (savedRun) {
        el.resumeRunBanner.classList.remove("hidden");
        const qNum = Math.min(savedRun.questions.length, savedRun.currentIndex + 1);
        el.resumeRunTitle.textContent = `Resume ${savedRun.mode.label}`;
        el.resumeRunMeta.textContent = `Question ${qNum} of ${savedRun.questions.length} • ${savedRun.score} pts • Streak ${savedRun.streak}`;
      } else {
        el.resumeRunBanner.classList.add("hidden");
      }
    }

    el.devBadge.classList.toggle("hidden", !save.devUnlocked);
    syncCheatBadges();
    syncSoundButtons();

    const mountGroup = (container, list) => {
      if (!container) return;
      container.textContent = "";
      list.forEach((b) => container.appendChild(buildBandCard(b)));
    };
    mountGroup(el.favoriteTrack, GROUP_BANDS.favorite);
    mountGroup(el.piratesTrack, GROUP_BANDS.pirates);
    mountGroup(el.pensTrack, GROUP_BANDS.pens);
    mountGroup(el.pittTrack, GROUP_BANDS.pitt);
    mountGroup(el.psuTrack, GROUP_BANDS.psu);

    const hardMode = getModeById("HARD-MODE");
    if (hardUnlocked) {
      if (el.progressPanel) el.progressPanel.classList.add("hidden");
      if (el.hardModeTopSlot) {
        el.hardModeTopSlot.textContent = "";
        el.hardModeTopSlot.appendChild(buildEncoreCard(hardMode));
        el.hardModeTopSlot.classList.remove("hidden");
      }
      if (el.hardModeSlot) {
        el.hardModeSlot.textContent = "";
        el.hardModeSlot.classList.add("hidden");
      }
    } else {
      if (el.progressPanel) el.progressPanel.classList.remove("hidden");
      if (el.hardModeTopSlot) {
        el.hardModeTopSlot.textContent = "";
        el.hardModeTopSlot.classList.add("hidden");
      }
      if (el.hardModeSlot) {
        el.hardModeSlot.textContent = "";
        el.hardModeSlot.appendChild(buildEncoreCard(hardMode));
        el.hardModeSlot.classList.remove("hidden");
      }
    }

    if (xmasLightsEngine) window.requestAnimationFrame(() => xmasLightsEngine.refresh());
    if (spriteAnimator) window.requestAnimationFrame(() => spriteAnimator.syncNow());
  }

  // =========================================================================
  // 9. GAMEPLAY LOOP & LIFELINES (TRIPLE TIME +3 + 6 STAGE SPOTLIGHTS!)
  // =========================================================================
  function createFreshQState() {
    return {
      resolved: false,
      eliminatedIndices: new Set(),
      doubleDipArmed: false,
      doubleDipUsedFirstTry: false,
      tripleTimeArmed: false
    };
  }

  function startRun(modeId) {
    const mode = getModeById(modeId);
    if (!mode) return;
    if (!isModeUnlocked(mode.id)) {
      showToast(`Clear ${mode.bandLabel} Easy (14+) first to unlock ${mode.tierName}!`);
      return;
    }
    const pool = getPoolForMode(mode);
    if (pool.length === 0) {
      showToast(`No questions found for ${mode.label}. Check data/questions.js!`);
      return;
    }

    const deck = buildAntiRepeatDeck(mode, pool);
    const drawCount = Math.min(mode.questionsPerRun, deck.length);
    const chosenQuestions = deck.slice(0, drawCount);
    const usedIds = new Set(chosenQuestions.map((q) => q.id));
    let swapDeck = deck.slice(drawCount);
    if (swapDeck.length < 3) {
      swapDeck = swapDeck.concat(getSwapFallbackPool(mode, usedIds));
    }

    activeRun = {
      mode,
      poolSize: pool.length,
      questions: chosenQuestions,
      swapDeck,
      currentIndex: 0,
      score: 0,
      correctCount: 0,
      streak: 0,
      maxStreak: 0,
      clinchedToastShown: false,
      tripleTimeHits: 0,
      outcomeIcons: [],
      dotStates: new Array(drawCount).fill("pending"),
      teamStats: createEmptyTeamStats(),
      missed: [],
      lifelines: { fifty: false, doubleDip: false, swap: false, tripleTime: false },
      qState: createFreshQState()
    };

    liveSnowIntensity = save.snowBaseIntensity;
    isHeatingUp = false;
    repairChristmasLights();
    syncCheatBadges();
    persistActiveRun();
    showScreen("game", getThemeForMode(mode));
    renderQuestion();
  }

  function resumeSavedRun() {
    const saved = loadSavedActiveRun();
    if (!saved) {
      showToast("No saved round to resume.");
      renderHub();
      return;
    }
    activeRun = saved;
    liveSnowIntensity = save.snowBaseIntensity;
    isHeatingUp = activeRun.streak === 2 && !save.onFire;
    repairChristmasLights();
    syncCheatBadges();
    showScreen("game", getThemeForMode(activeRun.mode));
    renderQuestion();
    if (activeRun.qState.resolved) {
      const q = activeRun.questions[activeRun.currentIndex];
      Array.from(el.optionsGrid.querySelectorAll(".option-btn")).forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.answerIndex) btn.classList.add("correct");
      });
      showFeedback("info", "Resumed right after your answer — tap Next Question to continue.");
      revealNextButton();
      renderLifelines();
    } else {
      showToast(`Resumed ${activeRun.mode.label} (Q${activeRun.currentIndex + 1}/${activeRun.questions.length})!`);
    }
  }

  function syncCheatBadges() {
    el.cheatBadgeHub.classList.toggle("hidden", !cheatInfiniteLifelines);
    el.cheatBadgeGame.classList.toggle("hidden", !cheatInfiniteLifelines);

    const snowPct = Math.round(liveSnowIntensity * 100);
    const windTag = snowEngine ? snowEngine.getWindLabel() : "Calm";
    el.patriotsBadgeHub.classList.toggle("hidden", !cheatPatriotsSnow20x);
    el.patriotsBadgeGame.classList.toggle("hidden", !cheatPatriotsSnow20x);
    if (cheatPatriotsSnow20x) {
      el.patriotsBadgeHub.textContent = `BLIZZARD: 20x SNOW (${snowPct}% • ${windTag})`;
      el.patriotsBadgeGame.textContent = `20x SNOW (${snowPct}%)`;
    }

    const onFireNow = Boolean(save.onFire);
    el.fireBadgeHub.classList.toggle("hidden", !onFireNow);
    el.fireBadgeGame.classList.toggle("hidden", !onFireNow);

    el.xmasBadgeHub.classList.toggle("hidden", !cheatForceChristmas);
    el.xmasBadgeGame.classList.toggle("hidden", !cheatForceChristmas);
  }

  function renderLifelines() {
    if (!activeRun) return;
    syncCheatBadges();
    const { lifelines, qState, swapDeck } = activeRun;
    const currentQ = activeRun.questions[activeRun.currentIndex];
    const inf = cheatInfiniteLifelines;

    const remainingWrong = [0, 1, 2, 3].filter(
      (i) => i !== currentQ.answerIndex && !qState.eliminatedIndices.has(i)
    );

    const fiftySpent = !inf && lifelines.fifty;
    el.llFifty.classList.toggle("used", fiftySpent);
    el.llFifty.disabled = fiftySpent || qState.resolved || remainingWrong.length < 2;

    const doubleSpent = !inf && lifelines.doubleDip;
    el.llDouble.classList.toggle("used", doubleSpent);
    el.llDouble.classList.toggle("armed", qState.doubleDipArmed && !qState.resolved);
    el.llDouble.disabled = doubleSpent || qState.resolved || qState.doubleDipArmed;

    const swapSpent = !inf && lifelines.swap;
    el.llSwap.classList.toggle("used", swapSpent);
    el.llSwap.disabled = swapSpent || qState.resolved || qState.doubleDipUsedFirstTry || swapDeck.length === 0;

    const tripleSpent = !inf && lifelines.tripleTime;
    el.llHailMary.classList.toggle("used", tripleSpent);
    el.llHailMary.classList.toggle("armed", qState.tripleTimeArmed && !qState.resolved);
    el.llHailMary.disabled = tripleSpent || qState.resolved || qState.tripleTimeArmed || qState.doubleDipUsedFirstTry;
  }

  function updateGameScoreHud() {
    if (!activeRun) return;
    const passScore = activeRun.mode.passScore;
    const clearedNow = activeRun.score >= passScore;
    if (el.gameScoreText) {
      el.gameScoreText.textContent = clearedNow
        ? `Cleared! ${activeRun.score} pts`
        : `Score: ${activeRun.score} / ${passScore} to clear`;
    }
    if (el.gameScoreBox) el.gameScoreBox.classList.toggle("is-cleared", clearedNow);
    if (el.gameClinchText) {
      const remaining = Math.max(0, passScore - activeRun.score);
      el.gameClinchText.classList.toggle("is-clinched", clearedNow);
      el.gameClinchText.textContent = clearedNow
        ? "Cleared! Uncle Rick's heading onstage!"
        : `Need ${remaining} more to clear`;
    }
    if (el.gameDotsStrip) {
      const total = activeRun.questions.length;
      el.gameDotsStrip.style.gridTemplateColumns = `repeat(${total}, minmax(0, 1fr))`;
      if (!Array.isArray(activeRun.dotStates) || activeRun.dotStates.length !== total) {
        activeRun.dotStates = new Array(total).fill("pending");
      }
      el.gameDotsStrip.textContent = "";
      for (let i = 0; i < total; i++) {
        const dot = document.createElement("span");
        const st = activeRun.dotStates[i] || "pending";
        dot.className = "score-dot";
        if (st === "correct") dot.classList.add("dot-correct");
        else if (st === "tripletime") dot.classList.add("dot-hailmary");
        else if (st === "wrong") dot.classList.add("dot-wrong");
        else if (i === activeRun.currentIndex) dot.classList.add("dot-current");
        dot.title = `Q${i + 1}: ${st === "pending" ? (i === activeRun.currentIndex ? "Current" : "Upcoming") : st}`;
        el.gameDotsStrip.appendChild(dot);
      }
    }
    if (el.gameStreakPill) {
      const showStreak = activeRun.streak >= 2;
      el.gameStreakPill.classList.toggle("hidden", !showStreak);
      if (showStreak) el.gameStreakPill.textContent = `${activeRun.streak}x Streak`;
    }
    updateStageHeatLights();
    syncSoundButtons();
  }

  function renderQuestion() {
    if (!activeRun) return;
    const { mode, questions, currentIndex, qState } = activeRun;
    const q = questions[currentIndex];
    const total = questions.length;

    el.gameModeBadge.textContent = mode.label;
    updateGameScoreHud();
    el.gameProgressText.textContent = `Question ${currentIndex + 1} of ${total}`;
    el.gameProgressBar.style.width = `${Math.round(((currentIndex + 1) / total) * 100)}%`;

    const bandName = TEAM_NAMES[q.team] || q.team;
    el.qTeamBadge.textContent = bandName;
    el.qCategoryBadge.textContent = CATEGORY_LABELS[q.category] || q.difficulty || "Pittsburgh Trivia";

    const qEraId = resolveEraIdForQuestion(q, mode);
    renderGameSidelineCrew(qEraId, "question", true);

    const stageTheme = mode.pool === "hard" ? (TEAM_THEME_MAP[q.team] || "steelers") : (mode.stage || "steelers");
    updateGameWatermark(true, q.team, stageTheme);
    el.questionCard.setAttribute("data-stage", stageTheme);
    if (el.hudTeamLogo) {
      el.hudTeamLogo.src = STAGE_LOGOS[stageTheme] || STAGE_LOGOS.steelers;
      el.hudTeamLogo.classList.toggle("is-psu", stageTheme === "psu");
    }
    el.questionCard.setAttribute("data-team", q.team || "STEELERS-70S");

    el.qText.textContent = q.question;
    el.qText.classList.remove("anim-reveal");
    void el.qText.offsetWidth;
    el.qText.classList.add("anim-reveal");

    el.questionCard.classList.toggle("hail-mary-active", qState.tripleTimeArmed);
    el.qHailMaryBanner.classList.toggle("hidden", !qState.tripleTimeArmed);

    el.feedbackBanner.className = "feedback-banner hidden";
    el.feedbackBanner.textContent = "";
    el.btnNextQuestion.classList.add("hidden");

    el.optionsGrid.textContent = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dataset.index = String(idx);

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = LETTERS[idx];

      const label = document.createElement("span");
      label.className = "option-label";
      label.textContent = optText;

      btn.appendChild(letter);
      btn.appendChild(label);

      if (qState.eliminatedIndices.has(idx)) {
        btn.classList.add("eliminated");
        btn.disabled = true;
      }

      btn.addEventListener("click", () => handleOptionSelect(idx));
      el.optionsGrid.appendChild(btn);
    });

    updateStageHeatLights();
    renderLifelines();
  }

  function showFeedback(type, message) {
    el.feedbackBanner.className = `feedback-banner is-${type}`;
    el.feedbackBanner.textContent = message;
  }

  function handleOptionSelect(selectedIdx) {
    if (!activeRun || activeRun.qState.resolved) return;

    const { mode, questions, currentIndex, qState } = activeRun;
    const q = questions[currentIndex];
    if (qState.eliminatedIndices.has(selectedIdx)) return;

    const optionButtons = Array.from(el.optionsGrid.querySelectorAll(".option-btn"));

    // Correct Answer
    if (selectedIdx === q.answerIndex) {
      qState.resolved = true;
      const pts = qState.tripleTimeArmed ? CONFIG.tripleTimePoints : 1;
      activeRun.score += pts;
      activeRun.correctCount += 1;
      activeRun.streak += 1;
      if (activeRun.streak > activeRun.maxStreak) activeRun.maxStreak = activeRun.streak;
      if (qState.tripleTimeArmed) activeRun.tripleTimeHits += 1;
      activeRun.outcomeIcons.push(qState.tripleTimeArmed ? "🌟" : "🟩");
      if (Array.isArray(activeRun.dotStates)) {
        activeRun.dotStates[currentIndex] = qState.tripleTimeArmed ? "tripletime" : "correct";
      }
      if (activeRun.teamStats && activeRun.teamStats[q.team]) {
        activeRun.teamStats[q.team].correct += 1;
        activeRun.teamStats[q.team].total += 1;
      }

      markQuestionSeen(mode.id, q.id, activeRun.poolSize);
      save.totalCorrect += 1;
      save.totalAnswered += 1;
      if (activeRun.streak > save.bestStreak) save.bestStreak = activeRun.streak;
      persistSave();

      liveSnowIntensity = Number((liveSnowIntensity * 1.05).toFixed(4));

      optionButtons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.answerIndex) btn.classList.add("correct", "anim-pop");
      });

      updateGameScoreHud();
      if (!activeRun.clinchedToastShown && activeRun.score >= mode.passScore) {
        activeRun.clinchedToastShown = true;
        showToast(`${mode.passScore}+ CLINCHED! Uncle Rick's joining ${mode.bandLabel} onstage!`);
      }

      const wasOnFire = Boolean(save.onFire);
      let streakTag = "";
      let restoredTag = "";

      if (wasOnFire && !cheatInfiniteLifelines) {
        const lifelineMeta = [
          { key: "fifty", label: "50/50", btn: el.llFifty },
          { key: "doubleDip", label: "Double Dip", btn: el.llDouble },
          { key: "swap", label: "Swap Q", btn: el.llSwap },
          { key: "tripleTime", label: "Triple Time", btn: el.llHailMary }
        ];
        const missing = lifelineMeta.filter((item) => activeRun.lifelines[item.key] === true);
        if (missing.length > 0) {
          const picked = missing[Math.floor(Math.random() * missing.length)];
          activeRun.lifelines[picked.key] = false;
          restoredTag = ` • Restored ${picked.label}!`;
          showToast(`ON FIRE RECHARGE: ${picked.label} restored!`);
          if (picked.btn) {
            picked.btn.classList.remove("restored-flash");
            void picked.btn.offsetWidth;
            picked.btn.classList.add("restored-flash");
          }
        }
      }

      if (!wasOnFire && activeRun.streak === 2) {
        isHeatingUp = true;
        syncLightsState();
        playVoiceClip("heatingUp");
        streakTag = " — HE'S HEATING UP!";
        showToast("HE'S HEATING UP! (2 in a row — 4 Stadium Lights!)");
      } else if (!wasOnFire && activeRun.streak >= 3) {
        setOnFire(true, mode.team);
        playVoiceClip("onFire");
        streakTag = " — HE'S ON FIRE!";
        showToast("HE'S ON FIRE! (ALL 6 STADIUM LIGHTS!)");
      } else {
        if (wasOnFire) {
          save.onFireTeam = mode.team;
          persistSave();
          applyOnFireVisuals();
        }
        if (restoredTag) sfx.restore();
        else if (qState.tripleTimeArmed) sfx.tripleTimeHit();
        else sfx.correct();
      }

      updateStageHeatLights();
      syncCheatBadges();

      const correctEraId = resolveEraIdForQuestion(q, mode);
      const winQuip = getEraQuip(correctEraId, true);
      if (qState.tripleTimeArmed) {
        showFeedback("correct", `TRIPLE TIME! +${CONFIG.tripleTimePoints} pts! ${winQuip}${streakTag}${restoredTag}`);
      } else {
        showFeedback("correct", `Correct! +1 pt — ${winQuip}${streakTag}${restoredTag}`);
      }

      persistActiveRun();
      renderGameSidelineCrew(correctEraId, "correct", true);
      revealNextButton();
      renderLifelines();
      return;
    }

    // Wrong Answer — Double Dip First Try Save
    if (qState.doubleDipArmed && !qState.doubleDipUsedFirstTry) {
      qState.doubleDipUsedFirstTry = true;
      qState.eliminatedIndices.add(selectedIdx);

      const clickedBtn = optionButtons[selectedIdx];
      if (clickedBtn) {
        clickedBtn.classList.add("wrong", "anim-shake");
        clickedBtn.disabled = true;
      }

      sfx.wrong();
      renderGameSidelineCrew(resolveEraIdForQuestion(q, mode), "double-dip", true);
      persistActiveRun();
      showFeedback("info", "Double Dip saved you! That option is out — take your second guess.");
      renderLifelines();
      return;
    }

    // Wrong Answer — Final
    qState.resolved = true;
    activeRun.streak = 0;
    activeRun.outcomeIcons.push("🟥");
    if (Array.isArray(activeRun.dotStates)) activeRun.dotStates[currentIndex] = "wrong";
    if (activeRun.teamStats && activeRun.teamStats[q.team]) activeRun.teamStats[q.team].total += 1;
    markQuestionSeen(mode.id, q.id, activeRun.poolSize);
    save.totalAnswered += 1;
    persistSave();

    isHeatingUp = false;
    if (save.onFire) {
      setOnFire(false);
      showToast("Streak ended — stadium lights cooled off!");
    } else {
      syncLightsState();
    }
    activeRun.missed.push({
      teamLabel: TEAM_NAMES[q.team] || q.team,
      categoryLabel: CATEGORY_LABELS[q.category] || "Pittsburgh Trivia",
      question: q.question,
      chosen: q.options[selectedIdx],
      correct: q.options[q.answerIndex]
    });

    optionButtons.forEach((btn, i) => {
      btn.disabled = true;
      if (i === selectedIdx) btn.classList.add("wrong", "anim-shake");
      if (i === q.answerIndex) btn.classList.add("correct");
    });
    updateGameScoreHud();

    sfx.wrong();
    const wrongEraId = resolveEraIdForQuestion(q, mode);
    const missQuip = getEraQuip(wrongEraId, false);
    renderGameSidelineCrew(wrongEraId, "wrong", true);
    const prefix = qState.tripleTimeArmed ? "Triple Time missed! " : "";
    showFeedback("wrong", `${prefix}${missQuip} Answer: ${LETTERS[q.answerIndex]} (${q.options[q.answerIndex]})`);

    persistActiveRun();
    revealNextButton();
    renderLifelines();
  }

  function revealNextButton() {
    const isLast = activeRun.currentIndex >= activeRun.questions.length - 1;
    el.btnNextQuestion.textContent = isLast ? "See Final Results →" : "Next Question →";
    el.btnNextQuestion.classList.remove("hidden");
  }

  function useFiftyFifty() {
    if (!activeRun || (!cheatInfiniteLifelines && activeRun.lifelines.fifty) || activeRun.qState.resolved) return;
    const q = activeRun.questions[activeRun.currentIndex];
    const wrongIndices = [0, 1, 2, 3].filter(
      (i) => i !== q.answerIndex && !activeRun.qState.eliminatedIndices.has(i)
    );
    if (wrongIndices.length < 2) return;
    const toRemove = shuffleArray(wrongIndices).slice(0, 2);
    toRemove.forEach((idx) => activeRun.qState.eliminatedIndices.add(idx));
    if (!cheatInfiniteLifelines) activeRun.lifelines.fifty = true;
    const optionButtons = Array.from(el.optionsGrid.querySelectorAll(".option-btn"));
    toRemove.forEach((idx) => {
      if (optionButtons[idx]) {
        optionButtons[idx].classList.add("eliminated");
        optionButtons[idx].disabled = true;
      }
    });
    sfx.lifeline();
    persistActiveRun();
    showFeedback("info", "50/50 used — two wrong answers eliminated.");
    renderLifelines();
  }

  function useDoubleDip() {
    if (!activeRun || (!cheatInfiniteLifelines && activeRun.lifelines.doubleDip) || activeRun.qState.resolved || activeRun.qState.doubleDipArmed) return;
    if (!cheatInfiniteLifelines) activeRun.lifelines.doubleDip = true;
    activeRun.qState.doubleDipArmed = true;
    sfx.lifeline();
    persistActiveRun();
    showFeedback("info", "Double Dip armed — you get two guesses on this question!");
    renderLifelines();
  }

  function useSwapQuestion() {
    if (!activeRun || (!cheatInfiniteLifelines && activeRun.lifelines.swap) || activeRun.qState.resolved || activeRun.qState.doubleDipUsedFirstTry || activeRun.swapDeck.length === 0) return;
    if (activeRun.qState.doubleDipArmed) activeRun.lifelines.doubleDip = false;
    if (activeRun.qState.tripleTimeArmed) activeRun.lifelines.tripleTime = false;
    if (!cheatInfiniteLifelines) activeRun.lifelines.swap = true;
    activeRun.questions[activeRun.currentIndex] = activeRun.swapDeck.shift();
    activeRun.qState = createFreshQState();
    sfx.lifeline();
    renderQuestion();
    persistActiveRun();
    showFeedback("info", "Question swapped! Fresh draw from the vault.");
  }

  function useTripleTime() {
    if (!activeRun || (!cheatInfiniteLifelines && activeRun.lifelines.tripleTime) || activeRun.qState.resolved || activeRun.qState.tripleTimeArmed || activeRun.qState.doubleDipUsedFirstTry) return;
    if (!cheatInfiniteLifelines) activeRun.lifelines.tripleTime = true;
    activeRun.qState.tripleTimeArmed = true;
    el.questionCard.classList.add("hail-mary-active");
    el.qHailMaryBanner.classList.remove("hidden");
    sfx.lifeline();
    persistActiveRun();
    showFeedback("info", `Triple Time called! Answer correctly for +${CONFIG.tripleTimePoints} points!`);
    renderLifelines();
  }

  function advanceQuestion() {
    if (!activeRun || !activeRun.qState.resolved) return;
    if (activeRun.currentIndex + 1 < activeRun.questions.length) {
      activeRun.currentIndex += 1;
      activeRun.qState = createFreshQState();
      persistActiveRun();
      renderQuestion();
      if (window.innerWidth <= 760 && el.questionCard) {
        el.questionCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    } else {
      finishRun();
    }
  }

  // =========================================================================
  // 10. FINISH RUN & RESULTS (ANGEL VICTORY JAM vs WHIPLASH FAIL!)
  // =========================================================================
  function renderTeamBreakdownPanel(teamStats, show) {
    if (!el.resultsTeamBreakdown || !el.resultsTeamGrid) return;
    if (!show || !teamStats) {
      el.resultsTeamBreakdown.classList.add("hidden");
      return;
    }
    el.resultsTeamGrid.textContent = "";
    let anyShown = false;
    BANDS.forEach((b) => {
      const st = teamStats[b.id] || { correct: 0, total: 0 };
      if (st.total <= 0) return;
      anyShown = true;
      const pct = Math.round((st.correct / st.total) * 100);
      const tile = document.createElement("div");
      tile.className = `team-split-tile team-split-${b.id}`;
      tile.innerHTML = `
        <div class="team-split-top">
          <span>${b.label}</span>
          <span>${st.correct} / ${st.total} (${pct}%)</span>
        </div>
        <div class="team-split-bar-track">
          <div class="team-split-bar-fill" style="width: ${pct}%"></div>
        </div>
      `;
      el.resultsTeamGrid.appendChild(tile);
    });
    el.resultsTeamBreakdown.classList.toggle("hidden", !anyShown);
  }

  function renderMissedList(missed) {
    if (missed && missed.length > 0) {
      el.missedSection.classList.remove("hidden");
      el.missedList.textContent = "";
      missed.forEach((item) => {
        const div = document.createElement("div");
        div.className = "missed-item";
        if (item.teamLabel) {
          const metaTag = document.createElement("span");
          metaTag.className = "missed-meta";
          metaTag.textContent = `${item.teamLabel} • ${item.categoryLabel}`;
          div.appendChild(metaTag);
        }
        const qEl = document.createElement("p"); qEl.className = "missed-q"; qEl.textContent = item.question;
        const yourEl = document.createElement("p"); yourEl.className = "missed-your"; yourEl.textContent = `Your guess: ${item.chosen}`;
        const rightEl = document.createElement("p"); rightEl.className = "missed-right"; rightEl.textContent = `Correct answer: ${item.correct}`;
        div.appendChild(qEl); div.appendChild(yourEl); div.appendChild(rightEl);
        el.missedList.appendChild(div);
      });
    } else {
      el.missedSection.classList.add("hidden");
    }
  }

  function finishRun() {
    clearSavedActiveRun();
    const { mode, score, correctCount, questions, tripleTimeHits, missed, teamStats } = activeRun;
    const total = questions.length;
    const passScore = mode.passScore;
    const maxClean = total + (CONFIG.tripleTimePoints - 1);
    const passed = score >= passScore;

    const unlockedBefore = new Set(MODES.filter((m) => isModeUnlocked(m.id)).map((m) => m.id));
    const prevBest = getBestScore(mode.id);
    const isNewBest = score > prevBest;
    if (isNewBest) save.bestScores[mode.id] = score;

    if (passed) save.snowBaseIntensity = Number((save.snowBaseIntensity * 1.05).toFixed(4));
    else save.snowBaseIntensity = 1.0;
    liveSnowIntensity = save.snowBaseIntensity;
    persistSave();
    syncCheatBadges();

    const newlyUnlocked = MODES.filter((m) => !unlockedBefore.has(m.id) && isModeUnlocked(m.id));
    isHeatingUp = false;
    syncLightsState();

    const theme = passed ? getThemeForMode(mode) : "flag";
    showScreen("results", theme);
    if (el.resultsCard) el.resultsCard.classList.toggle("is-whiplash-fail", !passed);

    const wmTeam = mode.pool === "hard" ? (questions[questions.length - 1]?.team || "STEELERS-70S") : mode.bandId;
    updateGameWatermark(passed, wmTeam, passed ? getThemeForMode(mode) : "steelers");

    const resultsBandId = mode.pool === "hard" ? "HARD-MODE" : mode.bandId;
    renderResultsSidelineCrew(resultsBandId, passed, mode.bandLabel);

    el.resultsTrophy.textContent = !passed ? "🚩" : score > maxClean ? "⚠" : "★";
    if (!passed) {
      el.resultsHeading.textContent = "FLAG ON THE PLAY — 15-YARD PENALTY.";
    } else if (score > maxClean) {
      el.resultsHeading.textContent = "CHEATED!";
    } else if (score === maxClean) {
      el.resultsHeading.textContent = `${total} + 2 — TRIPLE TIME PERFECT!`;
    } else if (score >= total) {
      el.resultsHeading.textContent = "PERFECT RUN!";
    } else if (mode.pool === "hard") {
      el.resultsHeading.textContent = "Championship Vault Conquered!";
    } else {
      el.resultsHeading.textContent = `${mode.label} Cleared!`;
    }

    const bonusPts = tripleTimeHits * (CONFIG.tripleTimePoints - 1);
    const bonusText = tripleTimeHits > 0 ? ` (includes +${bonusPts} Triple Time bonus)` : "";
    if (!passed) {
      el.resultsSubtext.textContent = `Personal foul on the quiz! You scored ${score} points${bonusText} — hit ${passScore}+ so Uncle Rick can celebrate onstage with ${mode.bandLabel}!`;
    } else if (score > maxClean) {
      el.resultsSubtext.textContent = `You scored ${score} points${bonusText}. Totally legitimate, definitely didn't crank Yinzer mode.`;
    } else if (score === maxClean) {
      el.resultsSubtext.textContent = `${total}/${total} PLUS the Triple Time (+3) nail — absolute Pittsburgh legend!`;
    } else if (score >= total) {
      el.resultsSubtext.textContent = `${score} points — flawless round${bonusText}! Uncle Rick is waving the Terrible Towel onstage!`;
    } else {
      el.resultsSubtext.textContent = `You scored ${score} points${bonusText} and crushed the ${passScore}-point mark!`;
    }

    el.resScore.textContent = score === maxClean ? `${total} + 2` : score > maxClean ? `${score} (CHEATED)` : `${score} pts`;
    el.resAccuracy.textContent = `${correctCount} / ${total}`;
    if (el.resStreak) el.resStreak.textContent = `${activeRun.maxStreak} in a row`;
    const bestVal = getBestScore(mode.id);
    const bestLabel = bestVal > maxClean ? "CHEATED" : bestVal === maxClean ? `${total} + 2` : bestVal === total ? "Perfect" : `${bestVal} pts`;
    el.resBest.textContent = `${bestLabel}${isNewBest ? " (NEW!)" : ""}`;

    renderTeamBreakdownPanel(teamStats, mode.pool === "hard");

    const isGrandChampNow = getClearedBandsCount() === BANDS.length && isModeCleared("HARD-MODE");
    if (el.btnResultsChampionNote) el.btnResultsChampionNote.classList.toggle("hidden", !isGrandChampNow);

    if (newlyUnlocked.length > 0) {
      const names = newlyUnlocked.map((m) => m.label).join(" & ");
      el.resultsUnlockBanner.textContent = `NEW UNLOCK: ${names}!`;
      el.resultsUnlockBanner.classList.remove("hidden");
      sfx.unlock();
      launchConfetti();
    } else if (passed) {
      el.resultsUnlockBanner.classList.add("hidden");
      sfx.unlock();
      launchConfetti();
    } else {
      el.resultsUnlockBanner.classList.add("hidden");
      sfx.whiplashFail();
    }

    if (el.btnPlayAgain) {
      el.btnPlayAgain.textContent = `Play Again (New ${total})`;
    }

    const nextMode = getNextModeInTrack(mode);
    if (nextMode && isModeUnlocked(nextMode.id)) {
      el.btnNextDecade.textContent = `Play ${nextMode.label} →`;
      el.btnNextDecade.classList.remove("hidden");
      el.btnNextDecade.onclick = () => startRun(nextMode.id);
    } else {
      el.btnNextDecade.classList.add("hidden");
      el.btnNextDecade.onclick = null;
    }

    renderMissedList(missed);
  }

  // =========================================================================
  // 11. BACKUP / RESTORE SAVE CODE (Base64 JSON)
  // =========================================================================
  function buildShareableScoreText() {
    if (!activeRun) return "";
    const { mode, score, correctCount, questions, maxStreak, outcomeIcons } = activeRun;
    const total = questions.length;
    const maxClean = total + (CONFIG.tripleTimePoints - 1);
    const passed = score >= mode.passScore;
    const scoreTag = score === maxClean ? `${total} + 2 (TRIPLE TIME PERFECT!)` : score > maxClean ? `${score} (CHEATED)` : `${score} pts`;
    const statusTag = passed ? "ERA CLEARED (TERRIBLE TOWEL WAVING!)" : "FLAG ON THE PLAY (15-YARD PENALTY)";
    const row1 = outcomeIcons.slice(0, 10).join("");
    const row2 = outcomeIcons.slice(10).join("");
    const grid = row2 ? `${row1}\n${row2}` : row1;
    return [
      `Uncle Rick's Pittsburgh Sports Vault`,
      `${mode.label}: ${scoreTag} (${correctCount}/${total}) - ${statusTag}`,
      `Best Streak: ${maxStreak} | Vault Progress: ${getClearedBandsCount()}/${BANDS.length} Eras (${getClearedTiersCount()}/${BAND_MODES.length} Tiers)`,
      grid
    ].filter(Boolean).join("\n");
  }

  function encodeSaveCode() {
    const json = JSON.stringify({
      version: 2,
      bestScores: save.bestScores,
      snowBaseIntensity: save.snowBaseIntensity,
      totalCorrect: save.totalCorrect,
      totalAnswered: save.totalAnswered,
      bestStreak: save.bestStreak
    });
    return window.btoa(unescape(encodeURIComponent(json)));
  }

  function decodeSaveCode(code) {
    const json = decodeURIComponent(escape(window.atob(code.trim())));
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object" || typeof parsed.bestScores !== "object") {
      throw new Error("Invalid save format");
    }
    const cleanScores = {};
    for (const mode of MODES) {
      const val = Number(parsed.bestScores[mode.id]);
      if (Number.isFinite(val) && val >= 0 && val <= 60) cleanScores[mode.id] = Math.floor(val);
    }
    const parsedSnow = Number(parsed.snowBaseIntensity);
    const parsedCorrect = Number(parsed.totalCorrect);
    const parsedAnswered = Number(parsed.totalAnswered);
    const parsedStreak = Number(parsed.bestStreak);
    return {
      bestScores: cleanScores,
      snowBaseIntensity: Number.isFinite(parsedSnow) && parsedSnow >= 1.0 && parsedSnow <= 20 ? parsedSnow : null,
      totalCorrect: Number.isFinite(parsedCorrect) && parsedCorrect >= 0 ? Math.floor(parsedCorrect) : null,
      totalAnswered: Number.isFinite(parsedAnswered) && parsedAnswered >= 0 ? Math.floor(parsedAnswered) : null,
      bestStreak: Number.isFinite(parsedStreak) && parsedStreak >= 0 ? Math.floor(parsedStreak) : null
    };
  }

  function openBackupModal() {
    el.backupExportInput.value = encodeSaveCode();
    el.backupImportInput.value = "";
    el.backupStatus.textContent = "";
    el.modalBackup.classList.remove("hidden");
  }

  // =========================================================================
  // 12. VISUAL EFFECTS (Dynamic Canvas Snow, Random Wind, Unlimited Snowdrifts & Confetti)
  // =========================================================================
  let snowEngine = null;

  function createSnowEngine() {
    const bgCanvas = el.snowCanvas;
    const pileCanvas = el.snowPileCanvas;
    if (!bgCanvas || !pileCanvas) return null;

    const bgCtx = bgCanvas.getContext("2d");
    const pileCtx = pileCanvas.getContext("2d");
    if (!bgCtx || !pileCtx) return null;

    // Always run holiday snowfall & drift accumulation (do not disable on Windows reduced-motion)

    const LEDGE_SELECTOR = [
      ".holiday-card",
      ".card-front .btn",
      ".card-rules-box",
      ".card-inside .btn",
      ".hub-hero",
      ".progress-panel",
      ".hard-mode-card",
      ".decade-card",
      ".band-card",
      ".hub-actions .btn",
      ".game-topbar .btn",
      ".game-score-box",
      ".lifeline-btn",
      ".question-card",
      ".option-btn",
      ".results-card",
      ".stat-tile",
      ".results-actions .btn"
    ].join(", ");

    const BASE_FLAKES = 120;
    const MAX_FLAKES = 1600;
    const CELL_PX = 5;
    const NORMAL_IDLE_MS = 3000;
    const PATRIOTS_IDLE_MS = 0;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const flakes = [];
    const burstParticles = [];
    const ledgeMap = new Map(); // HTMLElement -> { heights: Float32Array, cols: number, width: number, top: number, left: number, inset: number, seed: number }

    // Wind state machine: "calm" (straight down), "left", "right"
    const WIND_MODES = ["calm", "left", "right"];
    let windMode = "calm";
    let currentWindX = 0;
    let targetWindX = 0;
    let nextWindSwitchAt = performance.now() + 7000;

    let lastInteractionAt = performance.now();
    let lastPointerX = null;
    let lastPointerY = null;
    let isMelting = false;
    let lastFrameAt = performance.now();
    let lastScanAt = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      bgCanvas.width = Math.floor(width * dpr);
      bgCanvas.height = Math.floor(height * dpr);
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      pileCanvas.width = Math.floor(width * dpr);
      pileCanvas.height = Math.floor(height * dpr);
      pileCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      clearPiles(false);
    }

    function pickNextWind(now) {
      const choices = WIND_MODES.filter((m) => m !== windMode);
      // 80% chance to shift to a different wind direction, 20% stay
      windMode =
        Math.random() < 0.8
          ? choices[Math.floor(Math.random() * choices.length)]
          : windMode;

      const gustStrength = 55 + Math.random() * 65;
      if (windMode === "left") {
        targetWindX = -gustStrength;
      } else if (windMode === "right") {
        targetWindX = gustStrength;
      } else {
        targetWindX = (Math.random() - 0.5) * 14;
      }

      const interval = cheatPatriotsSnow20x
        ? 3500 + Math.random() * 3500
        : 8000 + Math.random() * 7000;
      nextWindSwitchAt = now + interval;
      syncCheatBadges();
    }

    function spawnFlake(randomY = false) {
      const size = 1.4 + Math.random() * 3.8;
      let x = Math.random() * width;
      let y = randomY ? Math.random() * height : -10 - Math.random() * 40;

      // When wind blows strongly sideways, also spawn flakes along the windward edge
      if (!randomY && Math.abs(currentWindX) > 25 && Math.random() < 0.38) {
        x = currentWindX > 0 ? -12 : width + 12;
        y = Math.random() * height * 0.85;
      }

      return {
        x,
        y,
        r: size,
        baseSpeedY: 28 + Math.random() * 52 + size * 6,
        swayAmp: 6 + Math.random() * 14,
        swayFreq: 0.7 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        opacity: 0.28 + Math.random() * 0.67
      };
    }

    function ensureFlakeCount() {
      const intensity = Math.max(1.0, liveSnowIntensity);
      const patriotsBoost = cheatPatriotsSnow20x ? 2.4 : 1.0;
      const desired = Math.min(
        MAX_FLAKES,
        Math.round(BASE_FLAKES * Math.pow(intensity, 1.35) * patriotsBoost)
      );

      while (flakes.length < desired) {
        flakes.push(spawnFlake(flakes.length < BASE_FLAKES));
      }
      if (flakes.length > desired + 40) {
        flakes.length = desired;
      }
    }

    function hasAnyPile() {
      for (const pile of ledgeMap.values()) {
        for (let i = 0; i < pile.heights.length; i++) {
          if (pile.heights[i] > 0.35) return true;
        }
      }
      return false;
    }

    function clearPiles(withBurst = false) {
      if (withBurst && hasAnyPile()) {
        for (const pile of ledgeMap.values()) {
          const step = Math.max(2, Math.floor(pile.cols / 16));
          for (let i = 1; i < pile.cols - 1; i += step) {
            const h = pile.heights[i];
            if (h > 1.5) {
              const drops = Math.min(4, Math.ceil(h / 18));
              for (let d = 0; d < drops; d++) {
                burstParticles.push({
                  x: pile.left + pile.inset + i * CELL_PX + (Math.random() - 0.5) * 6,
                  y: pile.top - Math.random() * Math.min(h, 60),
                  vx: currentWindX * 0.35 + (Math.random() - 0.5) * 80,
                  vy: -20 - Math.random() * 55,
                  r: 1.8 + Math.random() * 3.0,
                  alpha: 0.9
                });
              }
            }
          }
        }
        isMelting = true;
      } else {
        ledgeMap.clear();
        isMelting = false;
        pileCtx.clearRect(0, 0, width, height);
      }
    }

    function recordInteraction(source) {
      // Accumulation is immediate, so ignore passive mouse movement; brush off piles on clicks/taps/scrolls
      if (source === "move") {
        return;
      }
      if (cheatPatriotsSnow20x && source === "scroll") {
        return;
      }
      lastInteractionAt = performance.now();
      if (hasAnyPile()) {
        clearPiles(true);
      }
    }

    function scanLedges() {
      const activeScreen = document.querySelector(".screen.active");
      if (!activeScreen) {
        ledgeMap.clear();
        return;
      }

      // If any modal is open, only pile on that modal card
      const openModal = [el.modalDebug, el.modalBackup, el.modalLocker, el.modalChampion, el.modalOnFire]
        .find((m) => m && !m.classList.contains("hidden"));
      const root = openModal || activeScreen;
      const nodes = openModal
        ? root.querySelectorAll(".modal-card")
        : root.querySelectorAll(LEDGE_SELECTOR);

      const seen = new Set();
      nodes.forEach((node) => {
        if (!node || node.offsetParent === null) return;
        const rect = node.getBoundingClientRect();
        if (
          rect.width < 28 ||
          rect.height < 14 ||
          rect.bottom <= 0 ||
          rect.top >= height ||
          rect.right <= 0 ||
          rect.left >= width
        ) {
          return;
        }

        const cs = window.getComputedStyle(node);
        if (cs.visibility === "hidden" || Number(cs.opacity) < 0.05) return;

        seen.add(node);
        const radius = parseFloat(cs.borderTopLeftRadius) || 0;
        const inset = Math.min(10, Math.max(2, radius * 0.45));
        const usableW = Math.max(16, rect.width - inset * 2);
        const cols = Math.max(6, Math.ceil(usableW / CELL_PX) + 1);

        const existing = ledgeMap.get(node);
        if (!existing || Math.abs(existing.cols - cols) > 2) {
          ledgeMap.set(node, {
            heights: new Float32Array(cols),
            cols,
            width: usableW,
            top: rect.top,
            left: rect.left,
            inset,
            seed: Math.random() * 100
          });
        } else {
          existing.top = rect.top;
          existing.left = rect.left;
          existing.width = usableW;
          existing.inset = inset;
        }
      });

      // Prune detached or invisible elements
      for (const node of ledgeMap.keys()) {
        if (!seen.has(node)) {
          ledgeMap.delete(node);
        }
      }
    }

    function depositSnow(dt, now) {
      const intensity = Math.max(1.0, liveSnowIntensity);
      const speedMult = cheatPatriotsSnow20x ? 20 : 1;
      // Pixels of height added per second on average (3x slower scaling, immediate start, NO HEIGHT LIMIT)
      const growthPerSec = 0.55 * Math.pow(intensity, 1.15) * speedMult;
      const windBias = Math.max(-0.35, Math.min(0.35, currentWindX / 180));

      for (const pile of ledgeMap.values()) {
        const h = pile.heights;
        const n = pile.cols;
        if (n < 4) continue;

        // Organic uneven snowfall across the ledge + windward drift bias
        const drops = Math.max(3, Math.round(n * 0.35));
        const perDrop = (growthPerSec * dt * n) / drops;

        for (let d = 0; d < drops; d++) {
          let u = Math.random();
          // Shift distribution gently with wind direction
          if (windBias > 0) {
            u = Math.pow(u, 1 - windBias);
          } else if (windBias < 0) {
            u = 1 - Math.pow(1 - u, 1 + windBias);
          }
          const idx = Math.max(1, Math.min(n - 2, Math.floor(u * n)));
          const wave = 0.65 + 0.7 * Math.sin(idx * 0.22 + pile.seed + now * 0.00015);
          h[idx] += perDrop * Math.max(0.25, wave);
        }

        // Smooth snow-drift slumping (natural pillowy mounding, zero height cap)
        const maxSlope = 2.6;
        for (let pass = 0; pass < 3; pass++) {
          for (let i = 1; i < n - 1; i++) {
            const diffL = h[i] - h[i - 1];
            if (diffL > maxSlope) {
              const move = (diffL - maxSlope) * 0.36;
              h[i] -= move;
              h[i - 1] += move;
            }
            const diffR = h[i] - h[i + 1];
            if (diffR > maxSlope) {
              const move = (diffR - maxSlope) * 0.36;
              h[i] -= move;
              h[i + 1] += move;
            }
          }
          // Softly taper only the extreme left & right edges so drifts curve neatly at card corners
          h[0] = h[1] * 0.32;
          h[n - 1] = h[n - 2] * 0.32;
        }
      }
    }

    function meltPiles(dt) {
      let anyLeft = false;
      const decay = Math.pow(0.015, dt); // Rapid smooth brush-off over ~0.4s
      for (const pile of ledgeMap.values()) {
        const h = pile.heights;
        for (let i = 0; i < h.length; i++) {
          if (h[i] > 0.2) {
            h[i] *= decay;
            if (h[i] < 0.2) {
              h[i] = 0;
            } else {
              anyLeft = true;
            }
          }
        }
      }
      if (!anyLeft) {
        isMelting = false;
      }
    }

    function drawPiles() {
      pileCtx.clearRect(0, 0, width, height);

      for (const pile of ledgeMap.values()) {
        const h = pile.heights;
        const n = pile.cols;
        let maxH = 0;
        for (let i = 0; i < n; i++) {
          if (h[i] > maxH) maxH = h[i];
        }
        if (maxH < 0.35) continue;

        const baseX = pile.left + pile.inset;
        // Start as a crisp 1px frost line directly along the top edge, thickening naturally into full drifts
        const frostRatio = Math.min(1, maxH / 6);
        const baseY = pile.top + 0.5 + frostRatio * 1.5;
        const stepX = pile.width / (n - 1);

        pileCtx.save();
        pileCtx.beginPath();
        pileCtx.moveTo(baseX, baseY);

        // Smooth quadratic curve along the snowdrift crest (minimum visible 1px frost when active)
        let prevX = baseX;
        let prevY = baseY - Math.max(h[0] > 0.15 ? 1 : 0, h[0]);
        pileCtx.lineTo(prevX, prevY);

        for (let i = 1; i < n; i++) {
          const cx = baseX + i * stepX;
          const hi = h[i] > 0.15 ? Math.max(1, h[i]) : 0;
          const cy = baseY - hi;
          const midX = (prevX + cx) * 0.5;
          const midY = (prevY + cy) * 0.5;
          pileCtx.quadraticCurveTo(prevX, prevY, midX, midY);
          prevX = cx;
          prevY = cy;
        }
        pileCtx.lineTo(baseX + pile.width, baseY - (h[n - 1] > 0.15 ? Math.max(1, h[n - 1]) : 0));
        pileCtx.lineTo(baseX + pile.width, baseY);

        // Gentle scalloped snow lip that scales smoothly from 0px up to 4px as the drift deepens
        const lipDepth = Math.min(4.2, frostRatio * 1.4 + maxH * 0.06);
        pileCtx.quadraticCurveTo(
          baseX + pile.width * 0.5,
          baseY + lipDepth,
          baseX,
          baseY
        );
        pileCtx.closePath();

        const grad = pileCtx.createLinearGradient(0, baseY - Math.min(maxH, 260), 0, baseY + 4);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.55, "#edf6ff");
        grad.addColorStop(1, "#c8e0f5");

        pileCtx.shadowColor = "rgba(6, 18, 34, 0.35)";
        pileCtx.shadowBlur = 6;
        pileCtx.shadowOffsetY = 2;
        pileCtx.fillStyle = grad;
        pileCtx.fill();

        // Crisp icy top highlight rim
        pileCtx.shadowColor = "transparent";
        pileCtx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        pileCtx.lineWidth = 1;
        pileCtx.stroke();
        pileCtx.restore();
      }

      // Render burst shed particles on top
      if (burstParticles.length > 0) {
        pileCtx.save();
        for (let i = burstParticles.length - 1; i >= 0; i--) {
          const p = burstParticles[i];
          pileCtx.globalAlpha = Math.max(0, p.alpha);
          pileCtx.fillStyle = "#ffffff";
          pileCtx.beginPath();
          pileCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          pileCtx.fill();
        }
        pileCtx.restore();
      }
    }

    function step(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
      lastFrameAt = now;

      // Disable snow on the first two parts of the app (Card Front & Card Inside) AND when On Fire
      const onCardScreen = el.screens.card && el.screens.card.classList.contains("active");
      if (save.onFire || onCardScreen) {
        bgCtx.clearRect(0, 0, width, height);
        pileCtx.clearRect(0, 0, width, height);
        if (burstParticles.length > 0) burstParticles.length = 0;
        window.requestAnimationFrame(step);
        return;
      }

      // Update wind
      if (now >= nextWindSwitchAt) {
        pickNextWind(now);
      }
      const intensity = Math.max(1.0, liveSnowIntensity);
      const windIntensityBoost = Math.pow(intensity, 0.35) * (cheatPatriotsSnow20x ? 1.6 : 1.0);
      currentWindX += (targetWindX * windIntensityBoost - currentWindX) * Math.min(1, dt * 1.4);

      // Maintain falling flake count scaled to liveSnowIntensity
      ensureFlakeCount();

      const speedScale = Math.pow(intensity, 0.55) * (cheatPatriotsSnow20x ? 2.6 : 1.0);

      // Update & draw falling background snow
      bgCtx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const sway = Math.sin(now * 0.001 * f.swayFreq + f.phase) * f.swayAmp;
        f.x += (currentWindX + sway) * dt;
        f.y += f.baseSpeedY * speedScale * dt;

        // Wrap around horizontally and vertically
        if (f.y > height + 16) {
          const fresh = spawnFlake(false);
          flakes[i] = fresh;
        } else if (f.x < -28) {
          f.x = width + 20;
        } else if (f.x > width + 28) {
          f.x = -20;
        }

        bgCtx.globalAlpha = f.opacity;
        bgCtx.fillStyle = "#ffffff";
        bgCtx.beginPath();
        bgCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        bgCtx.fill();
      }
      bgCtx.globalAlpha = 1;

      // Update burst particles
      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const p = burstParticles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt; // gravity
        p.alpha -= dt * 1.5;
        if (p.alpha <= 0 || p.y > height + 20) {
          burstParticles.splice(i, 1);
        }
      }

      // Periodically sync visible element ledges
      if (now - lastScanAt > 350) {
        scanLedges();
        lastScanAt = now;
      }

      // Idle accumulation vs melt
      const idleThreshold = cheatPatriotsSnow20x ? PATRIOTS_IDLE_MS : NORMAL_IDLE_MS;
      const isIdle = now - lastInteractionAt >= idleThreshold;

      if (isMelting) {
        meltPiles(dt);
      } else if (isIdle) {
        depositSnow(dt, now);
      }

      drawPiles();
      window.requestAnimationFrame(step);
    }

    // Bind interaction listeners
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", () => {
      scanLedges();
      if (!cheatPatriotsSnow20x) recordInteraction("scroll");
    }, { passive: true });

    ["pointerdown", "touchstart", "wheel"].forEach((evt) => {
      window.addEventListener(evt, () => recordInteraction(evt), { passive: true });
    });

    window.addEventListener("pointermove", (e) => {
      if (lastPointerX === null || lastPointerY === null) {
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        return;
      }
      const dist = Math.hypot(e.clientX - lastPointerX, e.clientY - lastPointerY);
      if (dist > 18) {
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        recordInteraction("move");
      }
    }, { passive: true });

    resize();
    ensureFlakeCount();
    scanLedges();
    window.requestAnimationFrame(step);

    return {
      clearPiles,
      recordInteraction,
      getWindLabel: () => {
        if (windMode === "left") return "Wind ←";
        if (windMode === "right") return "Wind →";
        return "Calm";
      },
      kickIdleNow: () => {
        isMelting = false;
        lastInteractionAt = performance.now() - NORMAL_IDLE_MS - 1000;
        scanLedges();
      }
    };
  }

  function initSnowfall() {
    snowEngine = createSnowEngine();
  }

  // =========================================================================
  // 12b. SVG CHRISTMAS LIGHTS ENGINE (Active on December 25 or "xmas" debug)
  // =========================================================================
  let xmasLightsEngine = null;

  function isRealChristmasDay() {
    const now = new Date();
    return now.getMonth() === 11 && now.getDate() === 25;
  }

  function shouldShowChristmasLights() {
    return isRealChristmasDay() || cheatForceChristmas;
  }

  function createXmasLightsEngine() {
    const SVG_NS = "http://www.w3.org/2000/svg";
    const BULB_COLORS = ["red", "gold", "green", "blue", "purple"];
    const LIGHT_HOST_SELECTOR = [
      ".holiday-card",
      ".hub-hero",
      ".hard-mode-card",
      ".question-card",
      ".results-card"
    ].join(", ");

    let resizeObserver = null;
    let refreshScheduled = false;
    let isShattering = false;
    let pendingRefreshAfterShatter = false;
    let shatterStartRaf = null;

    function buildStringSvg(w, h) {
      const pad = 16;
      const svgW = w + pad * 2;
      const svgH = h + pad * 2;

      const svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("class", "xmas-lights-svg");
      svg.setAttribute("viewBox", `0 0 ${svgW} ${svgH}`);
      svg.setAttribute("aria-hidden", "true");
      svg.dataset.w = String(Math.round(w));
      svg.dataset.h = String(Math.round(h));

      const spacing = window.innerWidth <= 600 ? 30 : 36;
      const margin = 12;
      const xL = pad;
      const xR = pad + w;
      const yT = pad;
      const yB = pad + h;

      // Helper to generate points & scalloped wire path along a straight edge
      const wireSegments = [];
      const bulbs = [];

      function addEdge(x1, y1, x2, y2, nx, ny, baseAngle) {
        const len = Math.hypot(x2 - x1, y2 - y1);
        if (len < 30) return;
        const count = Math.max(2, Math.floor((len - margin * 2) / spacing) + 1);
        const startFrac = margin / len;
        const endFrac = 1 - margin / len;
        const pts = [];

        for (let i = 0; i < count; i++) {
          const t = count === 1 ? 0.5 : startFrac + (endFrac - startFrac) * (i / (count - 1));
          const px = x1 + (x2 - x1) * t;
          const py = y1 + (y2 - y1) * t;
          pts.push({ x: px, y: py });
        }

        // Scalloped cord path along this edge
        let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)}`;
        const sag = 3.2;
        const allAnchors = [{ x: x1, y: y1 }, ...pts, { x: x2, y: y2 }];
        for (let i = 0; i < allAnchors.length - 1; i++) {
          const a = allAnchors[i];
          const b = allAnchors[i + 1];
          const mx = (a.x + b.x) * 0.5 + nx * sag;
          const my = (a.y + b.y) * 0.5 + ny * sag;
          d += ` Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
        }
        wireSegments.push(d);

        pts.forEach((p, idx) => {
          const wobble = (idx % 2 === 0 ? -10 : 10);
          bulbs.push({
            x: p.x,
            y: p.y,
            angle: baseAngle + wobble
          });
        });
      }

      // Top edge (bulbs hang slightly inward/downward along top border)
      addEdge(xL + 10, yT, xR - 10, yT, 0, 1, 0);
      // Right edge (bulbs drape slightly outward right)
      addEdge(xR, yT + 10, xR, yB - 10, 1, 0, -90);
      // Bottom edge (bulbs hang slightly downward off bottom border)
      addEdge(xR - 10, yB, xL + 10, yB, 0, 1, 0);
      // Left edge (bulbs drape slightly outward left)
      addEdge(xL, yB - 10, xL, yT + 10, -1, 0, 90);

      // Draw dark green wire
      const wirePath = document.createElementNS(SVG_NS, "path");
      wirePath.setAttribute("class", "xmas-wire");
      wirePath.setAttribute("d", wireSegments.join(" "));
      svg.appendChild(wirePath);

      // Draw every SVG C9 bulb
      bulbs.forEach((b, idx) => {
        const color = BULB_COLORS[idx % BULB_COLORS.length];
        const g = document.createElementNS(SVG_NS, "g");
        g.setAttribute("class", "xmas-bulb");
        g.setAttribute("data-color", color);
        g.setAttribute(
          "transform",
          `translate(${b.x.toFixed(1)}, ${b.y.toFixed(1)}) rotate(${b.angle})`
        );
        g.dataset.bx = b.x.toFixed(2);
        g.dataset.by = b.y.toFixed(2);
        g.dataset.ba = String(b.angle);
        g.style.setProperty("--twinkle-delay", `${((idx % 7) * 0.28).toFixed(2)}s`);

        // Colored radial glow halo
        const halo = document.createElementNS(SVG_NS, "circle");
        halo.setAttribute("class", "bulb-halo");
        halo.setAttribute("cx", "0");
        halo.setAttribute("cy", "8");
        halo.setAttribute("r", "14");
        halo.setAttribute("fill", `url(#xmasGlow-${color})`);

        // Dark green socket
        const socket = document.createElementNS(SVG_NS, "rect");
        socket.setAttribute("class", "bulb-socket");
        socket.setAttribute("x", "-2.2");
        socket.setAttribute("y", "-1");
        socket.setAttribute("width", "4.4");
        socket.setAttribute("height", "4");
        socket.setAttribute("rx", "1");

        // Teardrop C9 glass shell
        const glass = document.createElementNS(SVG_NS, "path");
        glass.setAttribute("class", "bulb-glass");
        glass.setAttribute("d", "M-2.2 2.8 C-4.3 5.9 -4.1 10.9 0 13.2 C4.1 10.9 4.3 5.9 2.2 2.8 Z");

        // Center inner filament core (lights up dimly when Heating Up, full white-hot when On Fire)
        const core = document.createElementNS(SVG_NS, "ellipse");
        core.setAttribute("class", "bulb-core");
        core.setAttribute("cx", "0");
        core.setAttribute("cy", "8.2");
        core.setAttribute("rx", "1.6");
        core.setAttribute("ry", "3.1");

        // Tiny glass specular shine
        const shine = document.createElementNS(SVG_NS, "path");
        shine.setAttribute("class", "bulb-shine");
        shine.setAttribute("d", "M-1.5 5.1 C-2.1 6.7 -2.0 8.5 -1.1 9.8");

        // Jagged broken glass rim left behind after bulb shatters
        const stump = document.createElementNS(SVG_NS, "path");
        stump.setAttribute("class", "bulb-stump");
        stump.setAttribute("d", "M-2.2 2.8 L-2.6 5.2 L-1.1 3.9 L0.1 5.7 L1.2 4.1 L2.5 5.1 L2.2 2.8 Z");

        if (lightsShattered) {
          g.classList.add("is-shattered");
        }

        g.appendChild(halo);
        g.appendChild(socket);
        g.appendChild(stump);
        g.appendChild(glass);
        g.appendChild(core);
        g.appendChild(shine);
        svg.appendChild(g);
      });

      return svg;
    }

    function clearAll() {
      document.querySelectorAll(".xmas-lights-svg").forEach((node) => node.remove());
      document.querySelectorAll(".xmas-lit-host").forEach((elHost) => {
        elHost.classList.remove("xmas-lit-host");
      });
    }

    function refresh() {
      refreshScheduled = false;
      if (isShattering) {
        pendingRefreshAfterShatter = true;
        return;
      }
      syncLightsState();

      if (!shouldShowChristmasLights()) {
        clearAll();
        return;
      }

      const activeScreen = document.querySelector(".screen.active");
      if (!activeScreen) return;

      // Remove lights from hidden screens
      document.querySelectorAll(".screen:not(.active) .xmas-lights-svg").forEach((n) => n.remove());

      const hosts = activeScreen.querySelectorAll(LIGHT_HOST_SELECTOR);
      hosts.forEach((host) => {
        if (!host || host.offsetParent === null) return;
        const w = Math.round(host.offsetWidth);
        const h = Math.round(host.offsetHeight);
        if (w < 60 || h < 40) return;

        host.classList.add("xmas-lit-host");
        if (resizeObserver) {
          resizeObserver.observe(host);
        }

        const existing = host.querySelector(":scope > .xmas-lights-svg");
        if (
          existing &&
          Math.abs(Number(existing.dataset.w) - w) <= 2 &&
          Math.abs(Number(existing.dataset.h) - h) <= 2
        ) {
          return;
        }
        if (existing) existing.remove();
        host.appendChild(buildStringSvg(w, h));
      });
    }

    function scheduleRefresh() {
      if (refreshScheduled) return;
      refreshScheduled = true;
      window.requestAnimationFrame(refresh);
    }

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        if (shouldShowChristmasLights()) {
          scheduleRefresh();
        }
      });
    }

    // --- Glass Shard Physics Overlay (#shatter-canvas) ---
    const SHARD_PALETTE = {
      red: ["#ff334b", "#ff6b7d", "#c81d32", "#ffd6dc"],
      gold: ["#fdb927", "#ffe074", "#d98f00", "#fff7d1"],
      green: ["#2ecc71", "#7ef0aa", "#19874a", "#d9ffe8"],
      blue: ["#00b4ff", "#66d9ff", "#0074b8", "#dcf5ff"],
      purple: ["#b066ff", "#d6a8ff", "#6d2cb8", "#f3e5ff"]
    };

    const shards = [];
    const sparks = [];
    let shatterTimers = [];
    let shatterRaf = null;
    let shatterLastAt = 0;

    function syncShatterCanvasSize() {
      const c = el.shatterCanvas;
      if (!c) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const targetW = Math.floor(w * dpr);
      const targetH = Math.floor(h * dpr);
      if (c.width !== targetW || c.height !== targetH) {
        c.width = targetW;
        c.height = targetH;
      }
      const ctx = c.getContext("2d");
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { ctx, w, h };
    }

    function createJaggedPolygon(radius) {
      const sides = 3 + Math.floor(Math.random() * 3); // 3 to 5 jagged points
      const pts = [];
      for (let i = 0; i < sides; i++) {
        const ang = (i / sides) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
        const r = radius * (0.45 + Math.random() * 0.8);
        pts.push({ x: Math.cos(ang) * r, y: Math.sin(ang) * r });
      }
      return pts;
    }

    function getBulbScreenPos(bulb) {
      const svg = bulb.closest("svg.xmas-lights-svg");
      if (svg && bulb.dataset.bx !== undefined && bulb.dataset.by !== undefined) {
        const svgRect = svg.getBoundingClientRect();
        const vb = svg.viewBox && svg.viewBox.baseVal;
        if (svgRect.width > 0 && svgRect.height > 0 && vb && vb.width > 0 && vb.height > 0) {
          const bx = Number(bulb.dataset.bx);
          const by = Number(bulb.dataset.by);
          const rad = (Number(bulb.dataset.ba || 0) * Math.PI) / 180;
          // Offset 8 SVG units along bulb's local +Y axis (center of glass shell)
          const gx = bx - Math.sin(rad) * 8;
          const gy = by + Math.cos(rad) * 8;
          return {
            cx: svgRect.left + (gx / vb.width) * svgRect.width,
            cy: svgRect.top + (gy / vb.height) * svgRect.height
          };
        }
      }
      const rect = bulb.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return {
          cx: rect.left + rect.width * 0.5,
          cy: rect.top + rect.height * 0.5
        };
      }
      return null;
    }

    function spawnBulbBurst(cx, cy, colorKey, shardsCount) {
      const palette = SHARD_PALETTE[colorKey] || SHARD_PALETTE.gold;

      // Brief white-hot electrical pop flash
      sparks.push({
        x: cx,
        y: cy,
        r: 4.5,
        maxR: 18 + Math.random() * 8,
        alpha: 0.96,
        color: palette[0]
      });

      // 5-7 jagged glass shards tumbling outward and falling down the screen
      for (let i = 0; i < shardsCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 50 + Math.random() * 145;
        const size = 3.0 + Math.random() * 4.0;
        shards.push({
          x: cx + (Math.random() - 0.5) * 6,
          y: cy + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (45 + Math.random() * 95),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 15,
          alpha: 0.98,
          fadeRate: 0.12 + Math.random() * 0.14,
          color: palette[Math.floor(Math.random() * palette.length)],
          pts: createJaggedPolygon(size)
        });
      }

      if (!shatterRaf) {
        shatterLastAt = performance.now();
        shatterRaf = window.requestAnimationFrame(stepShatter);
      }
    }

    function stepShatter(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - shatterLastAt) / 1000));
      shatterLastAt = now;

      const surface = syncShatterCanvasSize();
      if (!surface || !surface.ctx) {
        shatterRaf = null;
        return;
      }
      const { ctx, w, h } = surface;
      ctx.clearRect(0, 0, w, h);

      // Draw pop flash sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.r += (sp.maxR - sp.r) * Math.min(1, dt * 18);
        sp.alpha -= dt * 6.2;
        if (sp.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, sp.alpha);
        const grad = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.r);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.45, sp.color);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & draw falling jagged glass shards
      const gravity = 820;
      for (let i = shards.length - 1; i >= 0; i--) {
        const s = shards[i];
        s.vx *= Math.pow(0.93, dt * 10);
        s.vy += gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.rot += s.vrot * dt;

        // Keep shards visible while dropping across the screen, fade out near bottom
        if (s.y > h * 0.78) {
          s.alpha -= dt * 1.65;
        } else {
          s.alpha -= dt * s.fadeRate;
        }

        if (s.alpha <= 0 || s.y > h + 40 || s.x < -50 || s.x > w + 50) {
          shards.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        for (let k = 1; k < s.pts.length; k++) {
          ctx.lineTo(s.pts[k].x, s.pts[k].y);
        }
        ctx.closePath();
        ctx.fillStyle = s.color;
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
        ctx.restore();
      }

      if (shards.length > 0 || sparks.length > 0) {
        shatterRaf = window.requestAnimationFrame(stepShatter);
      } else {
        ctx.clearRect(0, 0, w, h);
        shatterRaf = null;
      }
    }

    function cancelPendingShatters() {
      if (shatterStartRaf !== null) {
        window.cancelAnimationFrame(shatterStartRaf);
        shatterStartRaf = null;
      }
      shatterTimers.forEach((id) => clearTimeout(id));
      shatterTimers = [];
      isShattering = false;
      pendingRefreshAfterShatter = false;
    }

    function runShatterCascade(forceSound) {
      shatterStartRaf = null;

      // Sync SVG strings once to the settled post-answer card height BEFORE locking ResizeObserver
      isShattering = false;
      const savedShattered = lightsShattered;
      lightsShattered = false;
      refresh();
      lightsShattered = savedShattered;

      const activeScreen = document.querySelector(".screen.active");
      const bulbNodes = activeScreen
        ? Array.from(activeScreen.querySelectorAll(".xmas-bulb:not(.is-shattered)"))
        : [];

      if (bulbNodes.length === 0) {
        syncLightsState();
        return;
      }

      // Lock out ResizeObserver SVG rebuilds so bulbs stay connected through the entire cascade
      isShattering = true;
      pendingRefreshAfterShatter = false;
      syncLightsState();

      // Snapshot every bulb's exact screen coordinates & color up front
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const snapshots = bulbNodes.map((bulb) => {
        const pos = getBulbScreenPos(bulb);
        return {
          bulb,
          color: bulb.getAttribute("data-color") || "gold",
          cx: pos ? pos.cx : null,
          cy: pos ? pos.cy : null
        };
      });

      sfx.bulbShatter(forceSound);

      const cascadeSpanMs = 260;

      snapshots.forEach((snap, idx) => {
        const baseDelay =
          snapshots.length <= 1 ? 0 : (idx / (snapshots.length - 1)) * cascadeSpanMs;
        const delay = Math.max(0, Math.round(baseDelay + (Math.random() - 0.5) * 26));

        const tid = setTimeout(() => {
          let cx = snap.cx;
          let cy = snap.cy;
          if (snap.bulb && snap.bulb.isConnected) {
            const livePos = getBulbScreenPos(snap.bulb);
            if (livePos) {
              cx = livePos.cx;
              cy = livePos.cy;
            }
            snap.bulb.classList.add("is-shattered");
          }

          if (
            cx !== null &&
            cy !== null &&
            cy > -60 &&
            cy < vh + 60 &&
            cx > -60 &&
            cx < vw + 60
          ) {
            // Every single bulb on screen gets 5-7 glass shard particles
            const shardsCount = 5 + Math.floor(Math.random() * 3);
            spawnBulbBurst(cx, cy, snap.color, shardsCount);
          }
        }, delay);
        shatterTimers.push(tid);
      });

      const finalTid = setTimeout(() => {
        isShattering = false;
        syncLightsState();
        if (pendingRefreshAfterShatter) {
          pendingRefreshAfterShatter = false;
          refresh();
        }
      }, cascadeSpanMs + 50);
      shatterTimers.push(finalTid);
    }

    function triggerShatter(forceSound = false) {
      cancelPendingShatters();
      lightsShattered = true;
      // Wait 1 animation frame so synchronous layout updates (feedback banner, Next button, badges)
      // finish before capturing every bulb's settled position and locking the cascade.
      isShattering = true;
      syncLightsState();
      shatterStartRaf = window.requestAnimationFrame(() => runShatterCascade(forceSound));
    }

    function repairAll() {
      cancelPendingShatters();
      document.querySelectorAll(".xmas-bulb.is-shattered").forEach((b) => {
        b.classList.remove("is-shattered");
      });
      syncLightsState();
    }

    window.addEventListener("resize", scheduleRefresh);
    refresh();

    return {
      refresh,
      scheduleRefresh,
      clearAll,
      triggerShatter,
      repairAll,
      isShatteringNow: () => isShattering
    };
  }

  function initXmasLights() {
    xmasLightsEngine = createXmasLightsEngine();
  }


  function launchConfetti() {
    const canvas = el.confettiCanvas;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#A855F7", "#FDB927", "#E31837", "#2ECC71", "#38BDF8", "#FF7900", "#FFFFFF"];
    const pieces = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 180,
      w: 6 + Math.random() * 6,
      h: 10 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame += 1;
      if (frame < 130) {
        window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    window.requestAnimationFrame(tick);
  }



  // =========================================================================
  // 12c. DEBUG CHEAT CONSOLE MODAL ("debug" command — all cheats as buttons)
  // =========================================================================
  const DEBUG_SECTIONS = [
    {
      title: "State Toggles",
      items: [
        { code: "dev",      label: "Dev Unlock All",     aliases: "dev",                desc: "Unlock all Medium, Hard, Championship Vault & Locker Room eras.", toggle: true, isOn: () => Boolean(save.devUnlocked) },
        { code: "chiefs",   label: "Infinite Lifelines", aliases: "chiefs / yinzer",    desc: "Never consume 50/50, Double Dip, Swap Q, or Triple Time.",        toggle: true, isOn: () => Boolean(cheatInfiniteLifelines) },
        { code: "patriots", label: "20x Blizzard Snow",  aliases: "patriots / blizzard",desc: "Crank snowfall & ledge snowdrift accumulation to 20x speed.",     toggle: true, isOn: () => Boolean(cheatPatriotsSnow20x) },
        { code: "heat",     label: "Heating Up (2x)",    aliases: "heat",               desc: "Set Streak 2, pulse 4 stadium lights & play NBA Jam clip.",       toggle: true, isOn: () => Boolean(isHeatingUp && !save.onFire) },
        { code: "fire",     label: "On Fire (3x+)",      aliases: "fire",               desc: "Ignite all 6 stadium lights, team neon glow & shatter bulbs.",    toggle: true, isOn: () => Boolean(save.onFire) },
        { code: "xmas",     label: "Christmas Lights",   aliases: "xmas",               desc: "Force shatterable Dec 25 SVG border lights ON or OFF.",           toggle: true, isOn: () => Boolean(cheatForceChristmas) }
      ]
    },
    {
      title: "Gameplay & Screen Previews",
      items: [
        { code: "ace",    label: "Instant 100% Clear",     aliases: "ace / sweep",       desc: "Finish the active trivia round with every remaining Q right.",    closeOnRun: true },
        { code: "win",    label: "Victory Preview",        aliases: "win",               desc: "Jump to the Uncle Rick + coach & legend victory screen.",         closeOnRun: true },
        { code: "fail",   label: "Penalty Flag Fail",      aliases: "fail / flag",       desc: "Jump to the Angry Ref 15-yard penalty fail screen.",              closeOnRun: true },
        { code: "dots",   label: "20-Dot Scoreboard",      aliases: "dots",              desc: "Load mid-round game at Q16 with 20-dot strip & 4 lights.",        closeOnRun: true },
        { code: "resume", label: "Seed Mid-Round Save",    aliases: "resume",            desc: "Save a Q14/20 run and open the Hub Resume banner.",               closeOnRun: true },
        { code: "split",  label: "Hard Mode Breakdown",    aliases: "split",             desc: "Preview the Championship Vault era-by-era split results.",        closeOnRun: true }
      ]
    },
    {
      title: "Modals, Card & Audio",
      items: [
        { code: "locker", label: "Unlock Locker Room",     aliases: "locker",            desc: "Unlock all 19 Sideline Locker Room eras & open gallery.",         closeOnRun: true },
        { code: "champ",  label: "Secret Champion Note",   aliases: "champ",             desc: "Open the Grand Champion final note modal + confetti.",            closeOnRun: true },
        { code: "seal",   label: "Reset 3D Wax Seal",      aliases: "seal",              desc: "Return to the closed Christmas card cover to test 3D fold.",      closeOnRun: true },
        { code: "quips",  label: "Cycle Yinzer Quips",     aliases: "quips",             desc: "Play next Pittsburgh right/wrong one-liner toast & SFX.",         closeOnRun: false },
        { code: "sfx",    label: "Test Sound Effects",     aliases: "sfx",               desc: "Play Victory Chord followed by Penalty Whistle sting.",           closeOnRun: false }
      ]
    }
  ];

  function isDebugModalOpen() {
    return Boolean(el.modalDebug && !el.modalDebug.classList.contains("hidden"));
  }

  function closeDebugModal() {
    if (!el.modalDebug) return;
    el.modalDebug.classList.add("hidden");
  }

  function renderDebugModal() {
    if (!el.debugCheatsGrid) return;
    el.debugCheatsGrid.textContent = "";

    DEBUG_SECTIONS.forEach((sec) => {
      const wrap = document.createElement("div");
      const h = document.createElement("h4");
      h.className = "debug-section-title";
      h.textContent = sec.title;
      wrap.appendChild(h);

      const grid = document.createElement("div");
      grid.className = "debug-btn-grid";

      sec.items.forEach((item) => {
        const active = item.toggle && typeof item.isOn === "function" ? item.isOn() : false;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "debug-cheat-btn" + (active ? " is-active" : "");

        const top = document.createElement("div");
        top.className = "debug-cheat-top";

        const lbl = document.createElement("span");
        lbl.className = "debug-cheat-label";
        lbl.textContent = item.label;

        const badges = document.createElement("span");
        badges.className = "debug-cheat-badges";

        const codeBadge = document.createElement("span");
        codeBadge.className = "debug-cheat-code";
        codeBadge.textContent = item.aliases;
        badges.appendChild(codeBadge);

        if (item.toggle) {
          const st = document.createElement("span");
          st.className = "debug-cheat-state";
          st.textContent = active ? "ON" : "OFF";
          badges.appendChild(st);
        }

        top.appendChild(lbl);
        top.appendChild(badges);

        const desc = document.createElement("span");
        desc.className = "debug-cheat-desc";
        desc.textContent = item.desc;

        btn.appendChild(top);
        btn.appendChild(desc);
        btn.addEventListener("click", () => {
          unlockMobileAudio();
          if (item.closeOnRun) closeDebugModal();
          runDebugCheat(item.code);
          if (!item.closeOnRun && isDebugModalOpen()) renderDebugModal();
        });
        grid.appendChild(btn);
      });

      wrap.appendChild(grid);
      el.debugCheatsGrid.appendChild(wrap);
    });
  }

  function openDebugModal() {
    if (!el.modalDebug) return;
    renderDebugModal();
    el.modalDebug.classList.remove("hidden");
  }

  function toggleDebugModal() {
    if (isDebugModalOpen()) {
      closeDebugModal();
      showToast("DEBUG [debug]: Console closed.");
    } else {
      openDebugModal();
      sfx.lifeline();
      showToast("DEBUG [debug]: Cheat Console opened!");
    }
  }

  function runDebugCheat(code) {
    if (code === "ace") {
      if (!activeRun || !el.screens.game.classList.contains("active")) {
        showToast("DEBUG [ace]: Start any era trivia first, then trigger 'ace' to clear it 100%!");
        return;
      }
      const total = activeRun.questions.length;
      for (let i = activeRun.currentIndex; i < total; i++) {
        if (i === activeRun.currentIndex && activeRun.qState.resolved) continue;
        const q = activeRun.questions[i];
        const isTriple = (i === activeRun.currentIndex && activeRun.qState.tripleTimeArmed);
        const pts = isTriple ? CONFIG.tripleTimePoints : 1;
        activeRun.score += pts;
        activeRun.correctCount += 1;
        activeRun.streak += 1;
        if (activeRun.streak > activeRun.maxStreak) activeRun.maxStreak = activeRun.streak;
        if (isTriple) activeRun.tripleTimeHits += 1;
        activeRun.outcomeIcons.push(isTriple ? "🌟" : "🟩");
        if (Array.isArray(activeRun.dotStates)) {
          activeRun.dotStates[i] = isTriple ? "tripletime" : "correct";
        }
        if (activeRun.teamStats && activeRun.teamStats[q.team]) {
          activeRun.teamStats[q.team].correct += 1;
          activeRun.teamStats[q.team].total += 1;
        }
        markQuestionSeen(activeRun.mode.id, q.id, activeRun.poolSize);
        save.totalCorrect += 1;
        save.totalAnswered += 1;
        if (activeRun.streak > save.bestStreak) save.bestStreak = activeRun.streak;
      }
      activeRun.currentIndex = total - 1;
      activeRun.qState.resolved = true;
      if (activeRun.streak >= 3 && !save.onFire) {
        setOnFire(true, activeRun.mode.team, false, true);
      }
      persistSave();
      finishRun();
      showToast(`DEBUG [ace]: Cleared ${activeRun.mode.label} (${activeRun.correctCount}/${total} correct, ${activeRun.score} pts)!`);
      return;
    }

    if (code === "dev") {
      save.devUnlocked = !save.devUnlocked;
      persistSave();
      renderHub();
      sfx.cheatOn();
      showToast(save.devUnlocked ? "DEBUG [dev]: All Medium, Hard, Championship Vault & Locker Room eras unlocked!" : "DEBUG [dev]: Normal progression restored.");
      return;
    }

    if (code === "chiefs") {
      cheatInfiniteLifelines = !cheatInfiniteLifelines;
      syncCheatBadges();
      if (cheatInfiniteLifelines) { sfx.cheatOn(); showToast("YINZER MODE ON — Infinite Lifelines!"); }
      else { sfx.cheatOff(); showToast("YINZER MODE OFF — Normal Lifelines."); }
      if (activeRun) renderLifelines();
      return;
    }

    if (code === "patriots") {
      cheatPatriotsSnow20x = !cheatPatriotsSnow20x;
      if (cheatPatriotsSnow20x) {
        sfx.patriotsOn();
        if (snowEngine) snowEngine.kickIdleNow();
        syncCheatBadges();
        showToast(`BLIZZARD MODE ON — 20x Snow Accumulation (${Math.round(liveSnowIntensity * 100)}%)!`);
      } else {
        sfx.patriotsOff();
        syncCheatBadges();
        showToast("BLIZZARD MODE OFF — Normal Snow Speed.");
      }
      return;
    }

    if (code === "heat") {
      if (save.onFire) setOnFire(false);
      if (!activeRun && lightsShattered) repairChristmasLights();
      isHeatingUp = true;
      if (activeRun) {
        activeRun.streak = 2;
        updateGameScoreHud();
        showFeedback("info", "HE'S HEATING UP! (Debug — 4 stadium lights lit, next right answer ignites all 6!)");
      }
      syncLightsState();
      playVoiceClip("heatingUp", true);
      showToast("HE'S HEATING UP! (Debug — 4 Stadium Lights Lit)");
      return;
    }

    if (code === "fire") {
      const nextState = !save.onFire;
      const activeTeam = activeRun ? activeRun.mode.team : "STEELERS-70S";
      if (nextState) {
        playVoiceClip("onFire", true);
        setOnFire(true, activeTeam, true);
        if (activeRun) {
          activeRun.streak = Math.max(3, activeRun.streak);
          updateGameScoreHud();
        }
        showToast("HE'S ON FIRE! (Debug — All 6 Stadium Lights + Neon Glow ON)");
      } else {
        isHeatingUp = false;
        setOnFire(false);
        if (!activeRun && lightsShattered) repairChristmasLights();
        sfx.fireOff();
        if (activeRun) {
          activeRun.streak = 0;
          updateGameScoreHud();
        }
        showToast("ON FIRE OFF.");
      }
      return;
    }

    if (code === "xmas") {
      cheatForceChristmas = !cheatForceChristmas;
      syncCheatBadges();
      if (xmasLightsEngine) xmasLightsEngine.refresh();
      if (cheatForceChristmas) { sfx.xmasOn(); showToast("CHRISTMAS DAY LIGHTS ON (Debug)!"); }
      else { sfx.fireOff(); showToast("CHRISTMAS DAY LIGHTS OFF (Auto on Dec 25)."); }
      return;
    }

    if (code === "win") {
      const demoMode = activeRun ? activeRun.mode : getModeById("STEELERS-70S-EASY");
      const pool = getPoolForMode(demoMode);
      const total = demoMode.questionsPerRun;
      activeRun = {
        mode: demoMode, poolSize: pool.length, questions: pool.slice(0, total), swapDeck: [],
        currentIndex: total - 1, score: total - 1, correctCount: total - 3, streak: 5, maxStreak: 7,
        clinchedToastShown: true, tripleTimeHits: 1,
        outcomeIcons: Array.from({ length: total }, (_, i) => (i === 2 ? "🌟" : i % 7 === 6 ? "🟥" : "🟩")),
        dotStates: new Array(total).fill("correct"), teamStats: createEmptyTeamStats(), missed: [],
        lifelines: { fifty: true, doubleDip: false, swap: false, tripleTime: true }, qState: createFreshQState()
      };
      showScreen("results", getThemeForMode(demoMode));
      if (el.resultsCard) el.resultsCard.classList.remove("is-whiplash-fail");
      updateGameWatermark(true, demoMode.bandId, getThemeForMode(demoMode));
      renderResultsSidelineCrew(demoMode.bandId, true, demoMode.bandLabel);
      el.resultsTrophy.textContent = "★";
      el.resultsHeading.textContent = `${demoMode.label} Cleared! (Debug)`;
      el.resultsSubtext.textContent = "Previewing Uncle Rick celebrating onstage with the coach & legend!";
      el.resultsUnlockBanner.classList.add("hidden");
      el.resScore.textContent = `${total - 1} pts`;
      el.resAccuracy.textContent = `${total - 3} / ${total}`;
      if (el.resStreak) el.resStreak.textContent = "7 in a row";
      el.resBest.textContent = `${Math.max(total - 1, getBestScore(demoMode.id))} pts`;
      renderTeamBreakdownPanel(null, false);
      renderMissedList([]);
      sfx.unlock();
      launchConfetti();
      showToast(`DEBUG [win]: Uncle Rick celebrating onstage with ${demoMode.bandLabel}!`);
      return;
    }

    if (code === "fail") {
      const demoMode = activeRun ? activeRun.mode : getModeById("STEELERS-70S-EASY");
      const pool = getPoolForMode(demoMode);
      const total = demoMode.questionsPerRun;
      const failScore = Math.max(1, demoMode.passScore - 3);
      activeRun = {
        mode: demoMode, poolSize: pool.length, questions: pool.slice(0, total), swapDeck: [],
        currentIndex: total - 1, score: failScore, correctCount: failScore, streak: 0, maxStreak: 3,
        clinchedToastShown: false, tripleTimeHits: 0,
        outcomeIcons: Array.from({ length: total }, (_, i) => (i < failScore ? "🟩" : "🟥")),
        dotStates: new Array(total).fill("wrong"), teamStats: createEmptyTeamStats(), missed: [],
        lifelines: { fifty: true, doubleDip: true, swap: true, tripleTime: true }, qState: createFreshQState()
      };
      showScreen("results", "flag");
      if (el.resultsCard) el.resultsCard.classList.add("is-whiplash-fail");
      updateGameWatermark(false);
      renderResultsSidelineCrew(demoMode.bandId, false, demoMode.bandLabel);
      el.resultsTrophy.textContent = "🚩";
      el.resultsHeading.textContent = "FLAG ON THE PLAY — 15-YARD PENALTY.";
      el.resultsSubtext.textContent = `Personal foul on the quiz! You scored ${failScore} points — hit ${demoMode.passScore}+ so Uncle Rick can celebrate onstage with ${demoMode.bandLabel}!`;
      el.resultsUnlockBanner.classList.add("hidden");
      el.resScore.textContent = `${failScore} pts`;
      el.resAccuracy.textContent = `${failScore} / ${total}`;
      if (el.resStreak) el.resStreak.textContent = "3 in a row";
      el.resBest.textContent = `${getBestScore(demoMode.id)} pts`;
      renderTeamBreakdownPanel(null, false);
      renderMissedList([]);
      sfx.whiplashFail(true);
      showToast("DEBUG [fail]: Angry Ref Penalty Flag preview!");
      return;
    }

    if (code === "resume") {
      const demoMode = getModeById("STEELERS-70S-EASY");
      const demoPool = getPoolForMode(demoMode);
      const demoDeck = buildAntiRepeatDeck(demoMode, demoPool);
      const drawCount = Math.min(demoMode.questionsPerRun, demoDeck.length);
      const dotStates = new Array(drawCount).fill("pending");
      const demoIcons = [];
      let demoScore = 0, demoCorrect = 0;
      for (let i = 0; i < 13 && i < drawCount; i++) {
        if (i === 6) { dotStates[i] = "tripletime"; demoIcons.push("🌟"); demoScore += 3; demoCorrect += 1; }
        else if (i === 3 || i === 8 || i === 11) { dotStates[i] = "wrong"; demoIcons.push("🟥"); }
        else { dotStates[i] = "correct"; demoIcons.push("🟩"); demoScore += 1; demoCorrect += 1; }
      }
      activeRun = {
        mode: demoMode, poolSize: demoPool.length, questions: demoDeck.slice(0, drawCount),
        swapDeck: getSwapFallbackPool(demoMode, new Set(demoDeck.slice(0, drawCount).map((q) => q.id))),
        currentIndex: 13, score: demoScore, correctCount: demoCorrect, streak: 1, maxStreak: 4, clinchedToastShown: false,
        tripleTimeHits: 1, outcomeIcons: demoIcons, dotStates, teamStats: createEmptyTeamStats(), missed: [],
        lifelines: { fifty: true, doubleDip: false, swap: false, tripleTime: true }, qState: createFreshQState()
      };
      persistActiveRun();
      activeRun = null;
      renderHub();
      showScreen("hub", "xmas");
      sfx.cheatOn();
      showToast("DEBUG [resume]: Seeded mid-round save (Q14/20) on Hub!");
      return;
    }

    if (code === "dots") {
      const targetMode = activeRun ? activeRun.mode : getModeById("STEELERS-70S-EASY");
      const pool = getPoolForMode(targetMode);
      const deck = buildAntiRepeatDeck(targetMode, pool);
      const drawCount = Math.min(targetMode.questionsPerRun, deck.length);
      const pattern = ["correct","correct","wrong","correct","tripletime","correct","correct","wrong","correct","correct","correct","wrong","correct","correct","correct"];
      const dotStates = new Array(drawCount).fill("pending");
      const icons = [];
      let sc = 0, cc = 0;
      const filled = Math.min(15, drawCount - 1);
      for (let i = 0; i < filled; i++) {
        dotStates[i] = pattern[i % pattern.length];
        if (dotStates[i] === "tripletime") { sc += 3; cc += 1; icons.push("🌟"); }
        else if (dotStates[i] === "correct") { sc += 1; cc += 1; icons.push("🟩"); }
        else icons.push("🟥");
      }
      activeRun = {
        mode: targetMode, poolSize: pool.length, questions: deck.slice(0, drawCount),
        swapDeck: getSwapFallbackPool(targetMode, new Set(deck.slice(0, drawCount).map((q) => q.id))),
        currentIndex: filled, score: sc, correctCount: cc, streak: 2, maxStreak: 3, clinchedToastShown: sc >= targetMode.passScore,
        tripleTimeHits: 1, outcomeIcons: icons, dotStates, teamStats: createEmptyTeamStats(), missed: [],
        lifelines: { fifty: false, doubleDip: false, swap: false, tripleTime: true }, qState: createFreshQState()
      };
      persistActiveRun();
      showScreen("game", getThemeForMode(targetMode));
      renderQuestion();
      sfx.cheatOn();
      showToast("DEBUG [dots]: Loaded scoreboard + 4 stadium lights showcase!");
      return;
    }

    if (code === "split") {
      const hmMode = getModeById("HARD-MODE");
      const hmPool = getPoolForMode(hmMode);
      const sampleQs = hmPool.slice(0, 20);
      const sampleStats = createEmptyTeamStats();
      sampleStats["STEELERS-70S"] = { correct: 3, total: 3 };
      sampleStats["PIRATES-70S"] = { correct: 3, total: 3 };
      sampleStats["PENS-90S"] = { correct: 3, total: 4 };
      sampleStats["PITT-70S80S"] = { correct: 3, total: 3 };
      sampleStats["PSU-00S20S"] = { correct: 4, total: 4 };
      sampleStats["STEELERS-00S"] = { correct: 2, total: 3 };
      activeRun = {
        mode: hmMode, poolSize: hmPool.length, questions: sampleQs, swapDeck: [], currentIndex: 19,
        score: 18, correctCount: 16, streak: 4, maxStreak: 6, clinchedToastShown: true, tripleTimeHits: 1,
        outcomeIcons: ["🟩","🟩","🟩","🟥","🌟","🟩","🟩","🟩","🟥","🟩","🟩","🟩","🟥","🟩","🟩","🟩","🟥","🟩","🟩","🟩"],
        dotStates: new Array(20).fill("correct"), teamStats: sampleStats, missed: [],
        lifelines: { fifty: true, doubleDip: false, swap: false, tripleTime: true }, qState: createFreshQState()
      };
      showScreen("results", "hard");
      if (el.resultsCard) el.resultsCard.classList.remove("is-whiplash-fail");
      updateGameWatermark(true, "STEELERS-70S", "steelers");
      renderResultsSidelineCrew("HARD-MODE", true, "Championship Vault");
      el.resultsTrophy.textContent = "★";
      el.resultsHeading.textContent = "Championship Vault Conquered! (Debug)";
      el.resultsSubtext.textContent = "Previewing the Championship Hard Mode Era Breakdown panel.";
      el.resultsUnlockBanner.classList.add("hidden");
      el.resScore.textContent = "18 pts";
      el.resAccuracy.textContent = "16 / 20";
      if (el.resStreak) el.resStreak.textContent = "6 in a row";
      el.resBest.textContent = `${Math.max(18, getBestScore("HARD-MODE"))} pts`;
      renderTeamBreakdownPanel(sampleStats, true);
      renderMissedList([]);
      sfx.cheatOn();
      showToast("DEBUG [split]: Championship Vault Era Breakdown preview!");
      return;
    }

    if (code === "quips") {
      const eraOrder = BANDS.map((b) => b.id);
      const eraId = activeRun ? resolveEraIdForQuestion(activeRun.questions[activeRun.currentIndex], activeRun.mode) : eraOrder[Math.floor(quipDebugCursor / 2) % eraOrder.length];
      const isWin = quipDebugCursor % 2 === 0;
      quipDebugCursor += 1;
      const sampleQuip = getEraQuip(eraId, isWin);
      const bandLabel = TEAM_NAMES[eraId] || eraId;
      if (el.screens.game.classList.contains("active") && activeRun) {
        showFeedback(isWin ? "correct" : "wrong", `[${isWin ? "WIN" : "MISS"} QUIP] ${sampleQuip}`);
      }
      if (isWin) sfx.correct(); else sfx.wrong();
      showToast(`DEBUG [quips] ${bandLabel}: ${sampleQuip}`);
      return;
    }

    if (code === "locker") {
      cheatLockerUnlock = true;
      renderHub();
      openLockerRoom(activeRun ? resolveEraIdForQuestion(activeRun.questions[activeRun.currentIndex], activeRun.mode) : "STEELERS-70S");
      sfx.cheatOn();
      showToast("DEBUG [locker]: All 19 Sideline Locker Room eras unlocked!");
      return;
    }

    if (code === "champ") {
      openChampionNoteModal(true);
      showToast("DEBUG [champ]: Secret City of Champions Note opened!");
      return;
    }

    if (code === "sfx") {
      unlockMobileAudio();
      sfx.tripleTimeHit();
      showToast("DEBUG [sfx]: Playing Victory Chord -> Penalty Whistle!");
      setTimeout(() => sfx.whiplashFail(true), 680);
      return;
    }

    if (code === "seal") {
      closeLockerRoom();
      closeChampionNoteModal();
      showScreen("card", "xmas");
      resetCardCoverVisuals(true);
      sfx.lifeline();
      showToast("DEBUG [seal]: Card cover reset — tap the wax seal to test 3D fold!");
      return;
    }
  }

  // =========================================================================
  // 13. EVENT LISTENERS & DEBUG CODES
  // =========================================================================
  function bindEvents() {
    el.btnOpenCard.addEventListener("click", triggerCardBookOpen);
    el.btnEnterGame.addEventListener("click", () => { renderHub(); showScreen("hub", "xmas"); if (snowEngine) snowEngine.recordInteraction("enter"); });
    el.btnBackToCard.addEventListener("click", () => { resetCardCoverVisuals(false); showScreen("card", "xmas"); });

    if (el.btnResumeRun) el.btnResumeRun.addEventListener("click", resumeSavedRun);
    if (el.btnDiscardRun) {
      el.btnDiscardRun.addEventListener("click", () => {
        clearSavedActiveRun();
        renderHub();
        showToast("Saved round discarded.");
      });
    }

    if (el.btnLockerRoom) el.btnLockerRoom.addEventListener("click", () => openLockerRoom());
    if (el.btnCloseLocker) el.btnCloseLocker.addEventListener("click", closeLockerRoom);
    if (el.modalLocker) {
      el.modalLocker.addEventListener("click", (e) => { if (e.target === el.modalLocker) closeLockerRoom(); });
    }
    if (el.chkLockerAutoJam) {
      el.chkLockerAutoJam.addEventListener("change", () => {
        lockerState.autoJam = Boolean(el.chkLockerAutoJam.checked);
        sfx.lifeline();
        renderLockerRoom();
      });
    }
    if (el.chkLockerAngel) {
      el.chkLockerAngel.addEventListener("change", () => {
        lockerState.withAngel = Boolean(el.chkLockerAngel.checked);
        const crew = getLockerCrew(lockerState.eraId, lockerState.withAngel);
        lockerState.rows = pickRowsForCrew(crew, "results-pass");
        renderLockerRoom();
      });
    }
    if (el.btnLockerRandom) {
      el.btnLockerRandom.addEventListener("click", () => {
        lockerState.autoJam = false;
        const crew = getLockerCrew(lockerState.eraId, lockerState.withAngel);
        lockerState.rows = pickRowsForCrew(crew, "random", lockerState.rows);
        sfx.lifeline();
        renderLockerRoom();
      });
    }

    if (el.btnChampionNote) el.btnChampionNote.addEventListener("click", () => openChampionNoteModal(true));
    if (el.btnResultsChampionNote) el.btnResultsChampionNote.addEventListener("click", () => openChampionNoteModal(true));
    if (el.btnCloseChampion) el.btnCloseChampion.addEventListener("click", closeChampionNoteModal);
    if (el.modalChampion) {
      el.modalChampion.addEventListener("click", (e) => { if (e.target === el.modalChampion) closeChampionNoteModal(); });
    }

    // Hidden 5-tap Dev Unlock on Hub Title
    el.hubTitle.addEventListener("click", () => {
      titleTapCount += 1;
      clearTimeout(titleTapTimer);
      titleTapTimer = setTimeout(() => { titleTapCount = 0; }, 2500);
      if (titleTapCount >= 5) {
        titleTapCount = 0;
        save.devUnlocked = !save.devUnlocked;
        persistSave();
        renderHub();
        showToast(save.devUnlocked ? "Dev Mode ON — All Medium, Hard, Championship Vault & Locker Room unlocked!" : "Dev Mode OFF — Normal progression restored.");
      }
    });

    function toggleSoundSetting() {
      unlockMobileAudio();
      save.soundEnabled = !save.soundEnabled;
      persistSave();
      syncSoundButtons();
      showToast(save.soundEnabled ? "Sound ON" : "Sound OFF");
    }
    el.btnSoundToggle.addEventListener("click", toggleSoundSetting);
    if (el.btnGameSound) el.btnGameSound.addEventListener("click", toggleSoundSetting);

    el.btnResetProgress.addEventListener("click", () => {
      const ok = window.confirm("Reset all saved high scores and cleared eras on this device?");
      if (!ok) return;
      const keepSound = save.soundEnabled;
      save = createDefaultSave();
      save.soundEnabled = keepSound;
      liveSnowIntensity = 1.0;
      isHeatingUp = false;
      clearSavedActiveRun();
      persistSave();
      repairChristmasLights();
      applyOnFireVisuals();
      renderHub();
      showToast("Saved progress reset.");
    });

    el.btnCloseOnFire.addEventListener("click", closeOnFireModal);
    el.modalOnFire.addEventListener("click", (e) => {
      if (e.target === el.modalOnFire && !onFireModalLocked) closeOnFireModal();
    });

    el.btnBackup.addEventListener("click", openBackupModal);
    if (el.btnCloseDebug) el.btnCloseDebug.addEventListener("click", closeDebugModal);
    if (el.modalDebug) {
      el.modalDebug.addEventListener("click", (e) => { if (e.target === el.modalDebug) closeDebugModal(); });
    }
    if (el.devBadge) {
      el.devBadge.title = "Open Debug Cheat Console";
      el.devBadge.addEventListener("click", openDebugModal);
    }

    el.btnCloseBackup.addEventListener("click", () => el.modalBackup.classList.add("hidden"));
    el.modalBackup.addEventListener("click", (e) => {
      if (e.target === el.modalBackup) el.modalBackup.classList.add("hidden");
    });

    el.btnCopyBackup.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(el.backupExportInput.value);
        el.backupStatus.textContent = "Backup code copied to clipboard!";
      } catch {
        el.backupExportInput.select();
        el.backupStatus.textContent = "Selected code — press Ctrl+C / Cmd+C to copy.";
      }
    });

    el.btnImportBackup.addEventListener("click", () => {
      try {
        const restored = decodeSaveCode(el.backupImportInput.value);
        save.bestScores = restored.bestScores;
        if (restored.snowBaseIntensity !== null) {
          save.snowBaseIntensity = restored.snowBaseIntensity;
          liveSnowIntensity = restored.snowBaseIntensity;
        }
        if (restored.totalCorrect !== null) save.totalCorrect = restored.totalCorrect;
        if (restored.totalAnswered !== null) save.totalAnswered = restored.totalAnswered;
        if (restored.bestStreak !== null) save.bestStreak = restored.bestStreak;
        persistSave();
        renderHub();
        el.backupExportInput.value = encodeSaveCode();
        el.backupStatus.textContent = "Progress restored successfully!";
        showToast("Save code restored!");
      } catch {
        el.backupStatus.textContent = "Invalid backup code — double-check and try again.";
      }
    });

    function handleQuitToHub() {
      if (activeRun) persistActiveRun();
      activeRun = null;
      isHeatingUp = false;
      liveSnowIntensity = save.snowBaseIntensity;
      syncLightsState();
      syncCheatBadges();
      renderHub();
      showScreen("hub", "xmas");
      showToast("Round paused & saved — tap Resume anytime!");
    }
    el.btnQuitGame.addEventListener("click", handleQuitToHub);
    if (el.btnQuitGameMobile) el.btnQuitGameMobile.addEventListener("click", handleQuitToHub);

    el.llFifty.addEventListener("click", useFiftyFifty);
    el.llDouble.addEventListener("click", useDoubleDip);
    el.llSwap.addEventListener("click", useSwapQuestion);
    el.llHailMary.addEventListener("click", useTripleTime);
    el.btnNextQuestion.addEventListener("click", advanceQuestion);

    function handleRerollSprites() {
      if (!activeRun) return;
      sfx.lifeline();
      renderGameSidelineCrew(activeGameSpriteState.eraId, "random", true);
    }
    if (el.qSpriteStage) {
      el.qSpriteStage.addEventListener("click", handleRerollSprites);
      el.qSpriteStage.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleRerollSprites(); }
      });
    }

    if (el.btnShareScore) {
      el.btnShareScore.addEventListener("click", async () => {
        const summary = buildShareableScoreText();
        if (!summary) return;
        if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) {
          try { await navigator.share({ title: "Uncle Rick's Pittsburgh Sports Vault", text: summary }); return; } catch {}
        }
        try {
          await navigator.clipboard.writeText(summary);
          showToast("Score card copied! Paste it into a text!");
        } catch {
          window.prompt("Copy your score card:", summary);
        }
      });
    }

    el.btnPlayAgain.addEventListener("click", () => {
      if (activeRun) startRun(activeRun.mode.id);
    });

    el.btnResultsHub.addEventListener("click", () => {
      activeRun = null;
      if (el.resultsCard) el.resultsCard.classList.remove("is-whiplash-fail");
      renderHub();
      showScreen("hub", "xmas");
    });

    // Keyboard shortcuts + Debug Codes (debug, ace/sweep, dev, yinzer/chiefs/rockgod, blizzard/patriots, heat, fire, xmas, win, fail/flag/tempo, resume, dots, split, quips, locker, champ, sfx, seal)
    document.addEventListener("keydown", (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;

      if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key && e.key.length === 1 && /^[a-z]$/i.test(e.key)) {
        cheatKeyBuffer = (cheatKeyBuffer + e.key.toLowerCase()).slice(-12);

        if (cheatKeyBuffer.endsWith("debug")) {
          cheatKeyBuffer = "";
          toggleDebugModal();
          return;
        }

        const matched =
          (cheatKeyBuffer.endsWith("ace") || cheatKeyBuffer.endsWith("sweep")) ? "ace" :
          cheatKeyBuffer.endsWith("dev") ? "dev" :
          (cheatKeyBuffer.endsWith("yinzer") || cheatKeyBuffer.endsWith("chiefs") || cheatKeyBuffer.endsWith("rockgod")) ? "chiefs" :
          (cheatKeyBuffer.endsWith("blizzard") || cheatKeyBuffer.endsWith("patriots")) ? "patriots" :
          cheatKeyBuffer.endsWith("heat") ? "heat" :
          cheatKeyBuffer.endsWith("fire") ? "fire" :
          cheatKeyBuffer.endsWith("xmas") ? "xmas" :
          cheatKeyBuffer.endsWith("win") ? "win" :
          (cheatKeyBuffer.endsWith("fail") || cheatKeyBuffer.endsWith("flag") || cheatKeyBuffer.endsWith("tempo")) ? "fail" :
          cheatKeyBuffer.endsWith("resume") ? "resume" :
          cheatKeyBuffer.endsWith("dots") ? "dots" :
          cheatKeyBuffer.endsWith("split") ? "split" :
          cheatKeyBuffer.endsWith("quips") ? "quips" :
          cheatKeyBuffer.endsWith("locker") ? "locker" :
          cheatKeyBuffer.endsWith("champ") ? "champ" :
          cheatKeyBuffer.endsWith("sfx") ? "sfx" :
          cheatKeyBuffer.endsWith("seal") ? "seal" :
          null;

        if (matched) {
          cheatKeyBuffer = "";
          runDebugCheat(matched);
          if (isDebugModalOpen()) renderDebugModal();
          return;
        }
      } else if (snowEngine) {
        snowEngine.recordInteraction("keydown");
      }

      if (el.modalOnFire && !el.modalOnFire.classList.contains("hidden")) {
        if ((e.key === "Escape" || e.key === "Enter" || e.key === " ") && !onFireModalLocked) {
          e.preventDefault();
          closeOnFireModal();
        }
        return;
      }
      if (e.key === "Escape") {
        if (isDebugModalOpen()) { e.preventDefault(); closeDebugModal(); return; }
        if (el.modalLocker && !el.modalLocker.classList.contains("hidden")) { e.preventDefault(); closeLockerRoom(); return; }
        if (el.modalChampion && !el.modalChampion.classList.contains("hidden")) { e.preventDefault(); closeChampionNoteModal(); return; }
        if (el.modalBackup && !el.modalBackup.classList.contains("hidden")) { e.preventDefault(); el.modalBackup.classList.add("hidden"); return; }
      }

      if (!el.screens.game.classList.contains("active") || !activeRun) return;
      if (["1", "2", "3", "4"].includes(e.key) && !activeRun.qState.resolved) {
        handleOptionSelect(Number(e.key) - 1);
      } else if ((e.key === "Enter" || e.key === " ") && activeRun.qState.resolved) {
        e.preventDefault();
        advanceQuestion();
      }
    });
  }

  // =========================================================================
  // 14. BOOT
  // =========================================================================
  initCard();
  initSpriteAnimator();
  initSnowfall();
  initXmasLights();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (xmasLightsEngine) xmasLightsEngine.refresh();
    }).catch(() => {});
  }
  applyOnFireVisuals();
  bindEvents();
  validateQuestionBank();
  renderHub();
  if (urlOpenDebug) openDebugModal();
})();
