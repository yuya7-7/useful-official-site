(() => {
  const GATE_STORAGE_KEY = "useful_pkit_unlocked_v1";
  const PARTNER_NAME_KEY = "useful_pkit_partner_name_v1";
  const EXPECTED_HASH = "2d7f8635";

  // 紹介パートナー専用プラン（初期費用のちょうど50%報酬・Stripe決済URLや本名は一切含めない）
  const PARTNER_PLANS = {
    "5000": {
      initial: 5000,
      monthly: 5000,
      firstTotal: 10000,
      reward: 2500,
      pricePhrase: "通常 初期20,000円 → 実績掲載＆一言レビュー協力モニター価格【初期費用 5,000円】",
      shortPhrase: "初期5,000円（レビュー協力モニター割）＋月額5,000円",
      reviewCondition: true,
    },
    "10000": {
      initial: 10000,
      monthly: 5000,
      firstTotal: 15000,
      reward: 5000,
      pricePhrase: "通常 初期20,000円 → モニター半額枠【初期費用 10,000円】",
      shortPhrase: "初期10,000円（モニター半額）＋月額5,000円",
      reviewCondition: false,
    },
    "15000": {
      initial: 15000,
      monthly: 5000,
      firstTotal: 20000,
      reward: 7500,
      pricePhrase: "通常 初期20,000円 → 特別枠【初期費用 15,000円】",
      shortPhrase: "初期15,000円＋月額5,000円",
      reviewCondition: false,
    },
    "20000": {
      initial: 20000,
      monthly: 5000,
      firstTotal: 25000,
      reward: 10000,
      pricePhrase: "【初期費用 20,000円】",
      shortPhrase: "初期20,000円＋月額5,000円",
      reviewCondition: false,
    },
  };

  const PRESETS = {
    seitai: {
      label: "整体・接骨院",
      shopName: "〇〇整体院",
      areaText: "〇〇市〇〇区｜〇〇駅 徒歩3分",
      headline: "つらい肩こり・腰痛を\n根本からすっきり改善",
      subcopy: "国家資格・丁寧なカウンセリングで初めての方も安心",
      badges: "完全個室、当日予約OK、初回体験あり",
      menus:
        "初回限定 根本改善整体（60分） | 4,980円\n姿勢・骨盤バランス矯正 | 6,600円\n肩こり・自律神経ケアコース | 7,200円",
      ctaPrimary: "LINEでかんたん予約",
      ctaSecondary: "アクセス・電話",
      primaryColor: "#2d5a4c",
      accentColor: "#c28e5c",
      bgOuterTop: "#eef4f0",
      bgOuterBottom: "#dce8e1",
      screenBg: "#f9f8f4",
      textDark: "#232b28",
      textMuted: "#5a6560",
      lineGreenCta: true,
      showAiBubble: false,
      sectionTitle: "人気メニュー・料金目安",
    },
    salon: {
      label: "美容・ネイル・エステ",
      shopName: "Salon 〇〇",
      areaText: "〇〇エリア｜完全予約制プライベートサロン",
      headline: "大人女性のための\nご褒美ケア＆似合わせ施術",
      subcopy: "Instagramからのご予約多数・丁寧なマンツーマン対応",
      badges: "完全個室、夜20時まで営業、LINE予約OK",
      menus:
        "ご新規様限定 ケアコース | 5,900円\n人気No.1 オーダーメイド施術 | 7,800円\nメンテナンス・リペア | 4,500円",
      ctaPrimary: "LINEで空き状況を見る",
      ctaSecondary: "メニュー詳細",
      primaryColor: "#8e5952",
      accentColor: "#b57c75",
      bgOuterTop: "#f9efed",
      bgOuterBottom: "#eadad5",
      screenBg: "#fdfaf7",
      textDark: "#2b2422",
      textMuted: "#6f625e",
      lineGreenCta: true,
      showAiBubble: false,
      sectionTitle: "おすすめメニュー",
    },
    cafe: {
      label: "カフェ・飲食",
      shopName: "珈琲と季節菓子 〇〇",
      areaText: "〇〇駅 徒歩5分｜テイクアウト・貸切可",
      headline: "自家焙煎の香りと\nほっと一息つける隠れ家",
      subcopy: "こだわりのハンドドリップと手作りランチをご用意",
      badges: "Wi-Fi完備、テイクアウトOK、駐車場あり",
      menus:
        "本日のハンドドリップ珈琲 | 580円\n季節の特製ランチプレート | 1,380円\n自家製バスクチーズケーキ | 650円",
      ctaPrimary: "お席・テイクアウト予約",
      ctaSecondary: "アクセス・営業時間",
      primaryColor: "#4a3326",
      accentColor: "#b87333",
      bgOuterTop: "#f6efe6",
      bgOuterBottom: "#e8dac8",
      screenBg: "#faf6f0",
      textDark: "#2e241f",
      textMuted: "#6e5c52",
      lineGreenCta: false,
      showAiBubble: false,
      sectionTitle: "看板メニュー",
    },
    gym: {
      label: "ジム・教室",
      shopName: "PERSONAL GYM 〇〇",
      areaText: "〇〇駅 徒歩2分｜手ぶらで通える完全個室",
      headline: "無理なく続く指導で\n2ヶ月で理想のカラダへ",
      subcopy: "運動初心者9割・食事サポート付きでリバウンド防止",
      badges: "無料体験あり、ウェア貸出無料、早朝〜22時",
      menus:
        "初回カウンセリング＆体験（60分） | 無料\n月額通い放題ライトプラン | 19,800円〜\n2ヶ月集中ボディメイク | 98,000円",
      ctaPrimary: "無料体験を申し込む",
      ctaSecondary: "料金・アクセス",
      primaryColor: "#0f172a",
      accentColor: "#d97706",
      bgOuterTop: "#e2e8f0",
      bgOuterBottom: "#cbd5e1",
      screenBg: "#f8fafc",
      textDark: "#0f172a",
      textMuted: "#475569",
      lineGreenCta: false,
      showAiBubble: false,
      sectionTitle: "料金・体験プラン",
    },
    home: {
      label: "リフォーム・実業",
      shopName: "〇〇ホームサービス",
      areaText: "〇〇市・近郊エリア対応｜見積り無料",
      headline: "地域の住まいトラブルを\n明朗会計でスピード解決",
      subcopy: "小さな修繕から水回り・外装リフォームまで自社施工",
      badges: "見積り無料、追加請求なし、最短即日対応",
      menus:
        "水回り・クロス張り替え | 38,000円〜\nハウスクリーニング一式 | 18,000円〜\n外壁・屋根の無料点検 | 0円",
      ctaPrimary: "LINEで写真を送って見積り",
      ctaSecondary: "電話で相談する",
      primaryColor: "#1b5e4b",
      accentColor: "#ea580c",
      bgOuterTop: "#e9f2ee",
      bgOuterBottom: "#d5e6de",
      screenBg: "#f6f8f7",
      textDark: "#1f2933",
      textMuted: "#52606d",
      lineGreenCta: false,
      showAiBubble: false,
      sectionTitle: "対応サービス・料金目安",
    },
    corp: {
      label: "法人・BtoB",
      shopName: "株式会社〇〇",
      areaText: "〇〇県〇〇市｜法人・中小企業サポート",
      headline: "現場に寄り添う提案で\n御社の課題を最短解決",
      subcopy: "スマホ最適化＋24時間対応AIチャット相談にも対応",
      badges: "実績多数、オンライン相談可、最短翌日回答",
      menus:
        "初回課題ヒアリング・診断 | 無料\nスポット導入・改善支援 | 50,000円〜\n継続運用・保守サポート | 月額 5,000円〜",
      ctaPrimary: "無料相談・資料請求",
      ctaSecondary: "会社概要・実績",
      primaryColor: "#0f2942",
      accentColor: "#2563eb",
      bgOuterTop: "#e8f0fa",
      bgOuterBottom: "#d6e4f5",
      screenBg: "#f6f8fb",
      textDark: "#1e293b",
      textMuted: "#64748b",
      lineGreenCta: false,
      showAiBubble: true,
      sectionTitle: "事業内容・サービス",
    },
  };

  const els = {
    gateScreen: document.getElementById("gateScreen"),
    gateForm: document.getElementById("gateForm"),
    gateInput: document.getElementById("gateInput"),
    gateError: document.getElementById("gateError"),
    appShell: document.getElementById("appShell"),
    btnLock: document.getElementById("btnLock"),

    canvas: document.getElementById("mockupCanvas"),
    previewImg: document.getElementById("mockupPreviewImg"),
    presetGrid: document.getElementById("presetGrid"),
    shopName: document.getElementById("shopName"),
    areaText: document.getElementById("areaText"),
    headline: document.getElementById("headline"),
    subcopy: document.getElementById("subcopy"),
    badges: document.getElementById("badges"),
    menus: document.getElementById("menus"),
    ctaPrimary: document.getElementById("ctaPrimary"),
    ctaSecondary: document.getElementById("ctaSecondary"),
    dmCompliment: document.getElementById("dmCompliment"),
    primaryColor: document.getElementById("primaryColor"),
    primaryColorHex: document.getElementById("primaryColorHex"),
    accentColor: document.getElementById("accentColor"),
    accentColorHex: document.getElementById("accentColorHex"),
    partnerName: document.getElementById("partnerName"),
    prospectContact: document.getElementById("prospectContact"),
    optShowHeaderBand: document.getElementById("optShowHeaderBand"),
    optShowAiBubble: document.getElementById("optShowAiBubble"),
    optLineGreenCta: document.getElementById("optLineGreenCta"),
    pricePlan: document.getElementById("pricePlan"),
    rewardAmount: document.getElementById("rewardAmount"),
    rewardDetail: document.getElementById("rewardDetail"),
    dmTabs: document.getElementById("dmTabs"),
    dmOutput: document.getElementById("dmOutput"),
    btnDownloadTop: document.getElementById("btnDownloadTop"),
    btnDownloadMain: document.getElementById("btnDownloadMain"),
    btnCopyDmTop: document.getElementById("btnCopyDmTop"),
    btnCopyDmMain: document.getElementById("btnCopyDmMain"),
    btnRegenerateDm: document.getElementById("btnRegenerateDm"),
    btnResetPreset: document.getElementById("btnResetPreset"),
    toast: document.getElementById("toast"),
  };

  let currentPresetKey = "seitai";
  let currentDmMode = "ig_first";
  let latestDataUrl = "";
  let renderTimer = null;
  const imageCache = {};

  function fnv1aHex(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, "0");
  }

  function normalizeDigits(str) {
    return (str || "")
      .trim()
      .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0));
  }

  function unlockApp() {
    els.gateScreen.classList.add("hidden");
    els.appShell.classList.remove("hidden");
    els.gateError.textContent = "";
    try {
      localStorage.setItem(GATE_STORAGE_KEY, "1");
    } catch {}
    renderAll(true);
  }

  function lockApp() {
    try {
      localStorage.removeItem(GATE_STORAGE_KEY);
    } catch {}
    els.appShell.classList.add("hidden");
    els.gateScreen.classList.remove("hidden");
    els.gateInput.value = "";
    els.gateError.textContent = "";
    els.gateInput.focus();
  }

  els.gateForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = normalizeDigits(els.gateInput.value);
    if (fnv1aHex("useful-pkit::" + code) === EXPECTED_HASH) {
      unlockApp();
    } else {
      els.gateError.textContent = "パスコードが違います。もう一度ご確認ください。";
      els.gateInput.select();
    }
  });

  els.btnLock.addEventListener("click", lockApp);

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  function preloadPresetImages() {
    const srcMap = window.PRESET_HERO_IMAGES || {};
    const promises = Object.entries(srcMap).map(([key, dataUri]) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          imageCache[key] = img;
          resolve();
        };
        img.onerror = () => resolve();
        img.src = dataUri;
      });
    });
    return Promise.all(promises);
  }

  function applyPreset(key) {
    const p = PRESETS[key] || PRESETS.seitai;
    currentPresetKey = PRESETS[key] ? key : "seitai";

    els.presetGrid.querySelectorAll(".preset-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === currentPresetKey);
    });

    els.shopName.value = p.shopName;
    els.areaText.value = p.areaText;
    els.headline.value = p.headline;
    els.subcopy.value = p.subcopy;
    els.badges.value = p.badges;
    els.menus.value = p.menus;
    els.ctaPrimary.value = p.ctaPrimary;
    els.ctaSecondary.value = p.ctaSecondary;
    els.primaryColor.value = p.primaryColor;
    els.primaryColorHex.value = p.primaryColor;
    els.accentColor.value = p.accentColor;
    els.accentColorHex.value = p.accentColor;
    els.optLineGreenCta.checked = p.lineGreenCta;
    els.optShowAiBubble.checked = p.showAiBubble;

    renderAll(true);
  }

  function getState() {
    const p = PRESETS[currentPresetKey] || PRESETS.seitai;
    const rawBadges = (els.badges.value || "")
      .split(/[、,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 3);
    const rawMenus = (els.menus.value || "")
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 3)
      .map((line) => {
        const parts = line.split(/[|｜]/).map((s) => s.trim());
        return {
          name: parts[0] || "",
          price: parts[1] || "",
          note: parts[2] || "",
        };
      });

    return {
      presetKey: currentPresetKey,
      preset: p,
      shopName: (els.shopName.value || p.shopName).trim(),
      areaText: (els.areaText.value || "").trim(),
      headline: (els.headline.value || "").trim(),
      subcopy: (els.subcopy.value || "").trim(),
      badges: rawBadges,
      menus: rawMenus,
      ctaPrimary: (els.ctaPrimary.value || p.ctaPrimary).trim(),
      ctaSecondary: (els.ctaSecondary.value || p.ctaSecondary).trim(),
      dmCompliment: (els.dmCompliment.value || "").trim(),
      partnerName: (els.partnerName.value || "（ここに紹介者名を入力）").trim(),
      prospectContact: (els.prospectContact.value || "（相手のIG/Xアカウント名やURL）").trim(),
      primaryColor: /^#[0-9a-fA-F]{6}$/.test(els.primaryColorHex.value.trim())
        ? els.primaryColorHex.value.trim()
        : els.primaryColor.value,
      accentColor: /^#[0-9a-fA-F]{6}$/.test(els.accentColorHex.value.trim())
        ? els.accentColorHex.value.trim()
        : els.accentColor.value,
      showHeaderBand: els.optShowHeaderBand.checked,
      showAiBubble: els.optShowAiBubble.checked,
      lineGreenCta: els.optLineGreenCta.checked,
      plan: PARTNER_PLANS[els.pricePlan.value] || PARTNER_PLANS["10000"],
    };
  }

  function updateRewardBanner(plan) {
    els.rewardAmount.textContent = `${plan.reward.toLocaleString("ja-JP")}円 / 件`;
    const note = plan.reviewCondition
      ? `初期費用${plan.initial.toLocaleString("ja-JP")}円のちょうど50%（レビュー協力モニター割・決済手数料は制作側負担）`
      : `初期費用${plan.initial.toLocaleString("ja-JP")}円のちょうど50%（決済手数料は制作側負担・端数なし）`;
    els.rewardDetail.textContent = note;
  }

  const CANVAS_FONT =
    '-apple-system, BlinkMacSystemFont, "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo", sans-serif';

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function fillRoundRect(ctx, x, y, w, h, r, fillStyle) {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }

  function strokeRoundRect(ctx, x, y, w, h, r, strokeStyle, lineWidth = 1) {
    roundRectPath(ctx, x, y, w, h, r);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }

  function wrapLines(ctx, text, maxWidth, maxLines = 3) {
    const paragraphs = text.split("\n");
    const lines = [];
    for (const para of paragraphs) {
      if (!para) {
        lines.push("");
        continue;
      }
      let current = "";
      for (const ch of Array.from(para)) {
        const test = current + ch;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = ch;
          if (lines.length >= maxLines) break;
        } else {
          current = test;
        }
      }
      if (lines.length < maxLines && current) lines.push(current);
      if (lines.length >= maxLines) break;
    }
    return lines.slice(0, maxLines);
  }

  function fitFontSize(ctx, text, maxWidth, startSize, minSize, weight = "700") {
    let size = startSize;
    while (size > minSize) {
      ctx.font = `${weight} ${size}px ${CANVAS_FONT}`;
      if (ctx.measureText(text).width <= maxWidth) return size;
      size -= 2;
    }
    return minSize;
  }

  function drawCoverImage(ctx, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = x + (w - dw) / 2;
    const dy = y + (h - dh) / 2;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const n = parseInt(clean, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function renderCanvasAndSyncImg() {
    const s = getState();
    const canvas = els.canvas;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    ctx.clearRect(0, 0, W, H);

    // Background
    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, s.preset.bgOuterTop);
    bgGrad.addColorStop(1, s.preset.bgOuterBottom);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.fillStyle = hexToRgba(s.primaryColor, 0.08);
    ctx.beginPath();
    ctx.arc(860, 140, 220, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = hexToRgba(s.accentColor, 0.1);
    ctx.beginPath();
    ctx.arc(100, 1580, 240, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    let phoneTop = 64;
    if (s.showHeaderBand) {
      phoneTop = 170;
      const pillText = "スマホ最適化ホームページ 完成イメージ案";
      ctx.font = `700 22px ${CANVAS_FONT}`;
      const pillW = ctx.measureText(pillText).width + 44;
      fillRoundRect(ctx, (W - pillW) / 2, 34, pillW, 44, 22, s.primaryColor);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(pillText, W / 2, 57);

      const proposalTitle = `${s.shopName} 様 向けデザインご提案`;
      const titleSize = fitFontSize(ctx, proposalTitle, W - 80, 36, 22, "700");
      ctx.font = `700 ${titleSize}px ${CANVAS_FONT}`;
      ctx.fillStyle = s.preset.textDark;
      ctx.fillText(proposalTitle, W / 2, 118);
    }

    const phoneW = 784;
    const phoneH = s.showHeaderBand ? 1476 : 1580;
    const phoneX = (W - phoneW) / 2;
    const phoneY = phoneTop;

    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.28)";
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 20;
    fillRoundRect(ctx, phoneX, phoneY, phoneW, phoneH, 66, "#0f172a");
    ctx.restore();

    strokeRoundRect(ctx, phoneX + 3, phoneY + 3, phoneW - 6, phoneH - 6, 63, "#475569", 3);

    const pad = 22;
    const sx = phoneX + pad;
    const sy = phoneY + pad;
    const sw = phoneW - pad * 2;
    const sh = phoneH - pad * 2;

    ctx.save();
    roundRectPath(ctx, sx, sy, sw, sh, 46);
    ctx.clip();

    ctx.fillStyle = s.preset.screenBg;
    ctx.fillRect(sx, sy, sw, sh);

    // Status bar
    const statusH = 68;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(sx, sy, sw, statusH);
    fillRoundRect(ctx, sx + (sw - 176) / 2, sy + 18, 176, 36, 18, "#0f172a");

    ctx.fillStyle = "#111827";
    ctx.font = `700 24px ${CANVAS_FONT}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("9:41", sx + 42, sy + 37);

    const bx = sx + sw - 96;
    const by = sy + 27;
    strokeRoundRect(ctx, bx, by, 44, 20, 5, "#111827", 2.5);
    fillRoundRect(ctx, bx + 4, by + 4, 34, 12, 2, "#111827");
    fillRoundRect(ctx, bx + 46, by + 6, 4, 8, 2, "#111827");
    for (let i = 0; i < 4; i++) {
      const bh = 6 + i * 4;
      fillRoundRect(ctx, bx - 44 + i * 9, by + 20 - bh, 5, bh, 1.5, "#111827");
    }

    // Header
    const headerY = sy + statusH;
    const headerH = 88;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(sx, headerY, sw, headerH);
    ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
    ctx.fillRect(sx, headerY + headerH - 2, sw, 2);

    fillRoundRect(ctx, sx + 28, headerY + 26, 14, 36, 7, s.primaryColor);
    const brandSize = fitFontSize(ctx, s.shopName, 430, 30, 20, "700");
    ctx.font = `700 ${brandSize}px ${CANVAS_FONT}`;
    ctx.fillStyle = s.preset.textDark;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(s.shopName, sx + 54, headerY + 45);

    const miniCtaText = s.lineGreenCta ? "LINE予約" : "ご予約・相談";
    ctx.font = `700 20px ${CANVAS_FONT}`;
    const miniW = ctx.measureText(miniCtaText).width + 30;
    const miniX = sx + sw - 74 - miniW;
    fillRoundRect(ctx, miniX, headerY + 24, miniW, 40, 20, s.lineGreenCta ? "#06C755" : s.primaryColor);
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.fillText(miniCtaText, miniX + miniW / 2, headerY + 45);

    for (let i = 0; i < 3; i++) {
      fillRoundRect(ctx, sx + sw - 54, headerY + 32 + i * 11, 28, 3.5, 2, s.preset.textDark);
    }

    // Hero
    const heroY = headerY + headerH;
    const heroH = 476;
    const heroImg = imageCache[s.presetKey];

    ctx.save();
    ctx.beginPath();
    ctx.rect(sx, heroY, sw, heroH);
    ctx.clip();

    if (heroImg) {
      drawCoverImage(ctx, heroImg, sx, heroY, sw, heroH);
    } else {
      ctx.fillStyle = s.primaryColor;
      ctx.fillRect(sx, heroY, sw, heroH);
    }

    const heroGrad = ctx.createLinearGradient(0, heroY, 0, heroY + heroH);
    heroGrad.addColorStop(0, "rgba(15, 23, 42, 0.28)");
    heroGrad.addColorStop(0.42, "rgba(15, 23, 42, 0.45)");
    heroGrad.addColorStop(1, "rgba(15, 23, 42, 0.86)");
    ctx.fillStyle = heroGrad;
    ctx.fillRect(sx, heroY, sw, heroH);

    if (s.areaText) {
      const areaLabel = `📍 ${s.areaText}`;
      const areaFont = fitFontSize(ctx, areaLabel, sw - 96, 21, 16, "700");
      ctx.font = `700 ${areaFont}px ${CANVAS_FONT}`;
      const aw = Math.min(ctx.measureText(areaLabel).width + 32, sw - 56);
      fillRoundRect(ctx, sx + 28, heroY + 26, aw, 42, 21, "rgba(15, 23, 42, 0.68)");
      strokeRoundRect(ctx, sx + 28, heroY + 26, aw, 42, 21, "rgba(255, 255, 255, 0.35)", 1.5);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(areaLabel, sx + 44, heroY + 48);
    }

    ctx.font = `800 44px ${CANVAS_FONT}`;
    const hLines = wrapLines(ctx, s.headline || s.shopName, sw - 64, 3);
    const headlineLineH = 58;
    const ctaHeroH = 74;
    const ctaHeroY = heroY + heroH - ctaHeroH - 28;
    const subY = ctaHeroY - 34;
    const headlineStartY = subY - hLines.length * headlineLineH - 8;

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 12;
    hLines.forEach((line, i) => {
      ctx.fillText(line, sx + 32, headlineStartY + i * headlineLineH);
    });
    ctx.shadowBlur = 0;

    if (s.subcopy) {
      const subFont = fitFontSize(ctx, s.subcopy, sw - 64, 22, 16, "500");
      ctx.font = `500 ${subFont}px ${CANVAS_FONT}`;
      ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
      ctx.textBaseline = "middle";
      ctx.fillText(s.subcopy, sx + 32, subY);
    }

    const primaryCtaBg = s.lineGreenCta ? "#06C755" : s.accentColor;
    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.28)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    fillRoundRect(ctx, sx + 32, ctaHeroY, sw - 64, ctaHeroH, 16, primaryCtaBg);
    ctx.restore();

    const heroBtnLabel = `${s.ctaPrimary}  →`;
    const btnFont = fitFontSize(ctx, heroBtnLabel, sw - 120, 27, 20, "700");
    ctx.font = `700 ${btnFont}px ${CANVAS_FONT}`;
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(heroBtnLabel, sx + sw / 2, ctaHeroY + ctaHeroH / 2 + 1);

    ctx.restore();

    // Trust badges
    let curY = heroY + heroH + 26;
    const badgeList = s.badges.length ? s.badges : ["スマホ最適化", "かんたん予約", "初回歓迎"];
    const gap = 14;
    const cardW = (sw - 56 - gap * (badgeList.length - 1)) / badgeList.length;
    const badgeH = 74;

    badgeList.forEach((bText, idx) => {
      const bx2 = sx + 28 + idx * (cardW + gap);
      ctx.save();
      ctx.shadowColor = "rgba(15, 23, 42, 0.06)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 4;
      fillRoundRect(ctx, bx2, curY, cardW, badgeH, 14, "#ffffff");
      ctx.restore();
      strokeRoundRect(ctx, bx2, curY, cardW, badgeH, 14, hexToRgba(s.primaryColor, 0.16), 1.5);

      const label = `✓ ${bText}`;
      const bFont = fitFontSize(ctx, label, cardW - 20, 21, 15, "700");
      ctx.font = `700 ${bFont}px ${CANVAS_FONT}`;
      ctx.fillStyle = s.primaryColor;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, bx2 + cardW / 2, curY + badgeH / 2 + 1);
    });

    curY += badgeH + 34;

    // Menu cards
    fillRoundRect(ctx, sx + 28, curY + 2, 10, 32, 5, s.accentColor);
    ctx.font = `700 28px ${CANVAS_FONT}`;
    ctx.fillStyle = s.preset.textDark;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(s.preset.sectionTitle, sx + 50, curY);

    ctx.font = `500 18px ${CANVAS_FONT}`;
    ctx.fillStyle = s.preset.textMuted;
    ctx.textAlign = "right";
    ctx.fillText("すべて税込目安", sx + sw - 28, curY + 8);

    curY += 52;

    const menuItems = s.menus.length
      ? s.menus
      : [{ name: "おすすめ標準コース", price: "5,000円〜", note: "" }];

    const stickyBarH = 140;
    const aiReserve = s.showAiBubble ? 64 : 18;
    const availH = sy + sh - stickyBarH - aiReserve - curY;
    const cardGap = s.showAiBubble ? 12 : 16;
    const menuCardH = Math.min(126, Math.max(88, Math.floor((availH - cardGap * 2) / 3)));

    menuItems.forEach((item, idx) => {
      const my = curY + idx * (menuCardH + cardGap);
      ctx.save();
      ctx.shadowColor = "rgba(15, 23, 42, 0.07)";
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
      fillRoundRect(ctx, sx + 28, my, sw - 56, menuCardH, 16, "#ffffff");
      ctx.restore();
      strokeRoundRect(ctx, sx + 28, my, sw - 56, menuCardH, 16, "rgba(15, 23, 42, 0.07)", 1.5);

      fillRoundRect(ctx, sx + 28, my + 16, 8, menuCardH - 32, 4, idx === 0 ? s.accentColor : s.primaryColor);

      let rightReserve = 36;
      if (item.price) {
        const pFont = fitFontSize(ctx, item.price, 220, 26, 18, "800");
        ctx.font = `800 ${pFont}px ${CANVAS_FONT}`;
        const pw = ctx.measureText(item.price).width + 32;
        const px = sx + sw - 48 - pw;
        const py = my + (menuCardH - 48) / 2;
        fillRoundRect(ctx, px, py, pw, 48, 12, hexToRgba(s.accentColor, 0.13));
        ctx.fillStyle = s.primaryColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(item.price, px + pw / 2, py + 25);
        rightReserve = pw + 44;
      }

      const nameMaxW = sw - 56 - 38 - rightReserve;
      const nFont = fitFontSize(ctx, item.name, nameMaxW, 25, 18, "700");
      ctx.font = `700 ${nFont}px ${CANVAS_FONT}`;
      ctx.fillStyle = s.preset.textDark;
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      const nameY = item.note ? my + menuCardH * 0.36 : my + menuCardH / 2;
      ctx.fillText(item.name, sx + 54, nameY);

      if (item.note) {
        const noteFont = fitFontSize(ctx, item.note, nameMaxW, 18, 14, "500");
        ctx.font = `500 ${noteFont}px ${CANVAS_FONT}`;
        ctx.fillStyle = s.preset.textMuted;
        ctx.fillText(item.note, sx + 54, my + menuCardH * 0.72);
      }
    });

    // AI bubble
    const stickyY = sy + sh - stickyBarH;
    if (s.showAiBubble) {
      const bubbleText = "💬 24時間AI相談";
      ctx.font = `700 20px ${CANVAS_FONT}`;
      const bw = ctx.measureText(bubbleText).width + 34;
      const bh = 52;
      const bx3 = sx + sw - 28 - bw;
      const by3 = stickyY - bh - 16;
      ctx.save();
      ctx.shadowColor = "rgba(15, 23, 42, 0.25)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 5;
      fillRoundRect(ctx, bx3, by3, bw, bh, 26, s.primaryColor);
      ctx.restore();
      strokeRoundRect(ctx, bx3, by3, bw, bh, 26, "#ffffff", 2);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(bubbleText, bx3 + bw / 2, by3 + bh / 2 + 1);
    }

    // Bottom CTA bar
    ctx.save();
    ctx.shadowColor = "rgba(15, 23, 42, 0.12)";
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = -4;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(sx, stickyY, sw, stickyBarH);
    ctx.restore();
    ctx.fillStyle = "rgba(15, 23, 42, 0.08)";
    ctx.fillRect(sx, stickyY, sw, 2);

    const btnY = stickyY + 18;
    const btnH = 74;
    const leftBtnW = 248;
    const rightBtnW = sw - 56 - leftBtnW - 14;

    fillRoundRect(ctx, sx + 28, btnY, leftBtnW, btnH, 14, "#f1f5f9");
    strokeRoundRect(ctx, sx + 28, btnY, leftBtnW, btnH, 14, "#cbd5e1", 1.5);
    const secFont = fitFontSize(ctx, s.ctaSecondary, leftBtnW - 22, 22, 15, "700");
    ctx.font = `700 ${secFont}px ${CANVAS_FONT}`;
    ctx.fillStyle = s.preset.textDark;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(s.ctaSecondary, sx + 28 + leftBtnW / 2, btnY + btnH / 2 + 1);

    const rightX = sx + 28 + leftBtnW + 14;
    fillRoundRect(ctx, rightX, btnY, rightBtnW, btnH, 14, s.lineGreenCta ? "#06C755" : s.primaryColor);
    const priFont = fitFontSize(ctx, s.ctaPrimary, rightBtnW - 28, 24, 17, "700");
    ctx.font = `700 ${priFont}px ${CANVAS_FONT}`;
    ctx.fillStyle = "#ffffff";
    ctx.fillText(s.ctaPrimary, rightX + rightBtnW / 2, btnY + btnH / 2 + 1);

    fillRoundRect(ctx, sx + (sw - 220) / 2, sy + sh - 24, 220, 9, 5, "#1e293b");

    ctx.restore();

    ctx.font = `500 19px ${CANVAS_FONT}`;
    ctx.fillStyle = s.preset.textMuted;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      "※ デザイン完成イメージ案（写真・内容は仮配置です／公開時に差し替え可能）",
      W / 2,
      H - 36
    );

    latestDataUrl = canvas.toDataURL("image/png");
    els.previewImg.src = latestDataUrl;
  }

  function generateDmText(mode = currentDmMode) {
    const s = getState();
    const initialStr = s.plan.initial.toLocaleString("ja-JP");
    const monthlyStr = s.plan.monthly.toLocaleString("ja-JP");
    const rewardStr = s.plan.reward.toLocaleString("ja-JP");
    const compliment =
      s.dmCompliment ||
      `${s.shopName}様のInstagram（お店情報）を拝見し、とても素敵な雰囲気だと感じご連絡いたしました。`;

    if (mode === "ig_first") {
      return `${s.shopName}様、はじめまして！
${compliment}

もしよろしければスマホ用ホームページの参考になればと思い、勝手ながら${s.shopName}様向けの完成イメージを1枚作ってみました（添付画像）。

現在、店舗・個人事業主様向けに
${s.plan.pricePhrase}
＋ 月額 ${monthlyStr}円（サーバー・ドメイン管理＋月1回の軽微修正込み／最低6ヶ月）
で、公開まで丸投げできる制作プランをご案内しています。

・写真や文章の差し替えOK
・LINE予約ボタンやGoogleマップ連携も対応
・パソコンやサーバーの知識不要

もしご興味があれば、実際にスマホで動かせる制作サンプル一覧もお送りできますので、ひとこと返信いただけますでしょうか？
※ご不要でしたらスルーで大丈夫です。突然のご連絡失礼いたしました！`;
    }

    if (mode === "x_first") {
      return `${s.shopName}様、はじめまして！
${compliment}

現在、店舗様・個人事業主様向けに
${s.plan.pricePhrase}
＋ 月額 ${monthlyStr}円（管理・月1回修正込み／最低6ヶ月）で
スマホ最適化＆LINE予約導線つきのホームページ制作をご案内しています。

${s.shopName}様向けの仮デザインイメージもすぐお見せできますので、もし少しでもご興味があればひとこと返信いただけますでしょうか？
（※ご不要でしたらスルーで構いません！）`;
    }

    if (mode === "reply_second") {
      return `ご返信ありがとうございます！
こちらが実際にスマホ・PCで動かせる業種別の制作サンプル一覧です👇
https://useful-studio57.com/demos/

この中から近い雰囲気を選んでいただければ、${s.shopName}様向けに色・写真・文章をカスタマイズして制作・公開まで丸投げで対応できます（${s.plan.shortPhrase}・最低6ヶ月）。

「こんなことを載せたい」「もう少し詳しく聞きたい」などがあれば、制作担当へそのままおつなぎしますのでお気軽に教えてください！`;
    }

    if (mode === "downsell_5000") {
      return `ご検討いただきありがとうございます！
もし初期費用の面で少し迷われていらっしゃるようでしたら、1つだけ特別枠をご案内できます。

公開後に
① 制作実績としての掲載許可
② 簡単な一言レビューのご協力
の2点にご協力いただける場合、モニター特別枠として
通常 初期20,000円 → 初期費用【5,000円】（月額5,000円・最低6ヶ月はそのまま）
までお値引きして制作・公開まで丸投げ対応が可能です！

もしこの条件であれば進められそうでしょうか？お気軽にご返信ください！`;
    }

    const reviewMemo = s.plan.reviewCondition
      ? "\n・適用条件：実績掲載＋一言レビュー協力（5,000円モニター割）合意済み"
      : "";

    return `【紹介パートナー 引き継ぎ報告】
・紹介者名：${s.partnerName}
・見込み店舗/会社名：${s.shopName}
・業種プリセット：${s.preset.label}
・相手SNS/連絡先：${s.prospectContact}
・提示した料金：初期 ${initialStr}円 ＋ 月額 ${monthlyStr}円（最低6ヶ月）${reviewMemo}
・紹介報酬（初期の50%）：${rewardStr}円
・お客さんの反応/メモ：
（例：興味あり、サンプルを見てみたい／LINE予約ボタンを付けたいとのこと）

※仕様・決済リンクのご案内をお願いいたします！`;
  }

  function renderAll(immediate = false) {
    const s = getState();
    updateRewardBanner(s.plan);
    els.dmOutput.value = generateDmText(currentDmMode);
    if (immediate) {
      clearTimeout(renderTimer);
      renderCanvasAndSyncImg();
    } else {
      clearTimeout(renderTimer);
      renderTimer = setTimeout(renderCanvasAndSyncImg, 140);
    }
  }

  function sanitizeFilename(name) {
    return (name || "shop").replace(/[\\/:*?"<>|\s]+/g, "_").slice(0, 40);
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(",");
    const mime = parts[0].match(/:(.*?);/)[1];
    const bin = atob(parts[1]);
    const u8 = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    return new Blob([u8], { type: mime });
  }

  async function saveOrSharePng() {
    renderCanvasAndSyncImg();
    const s = getState();
    const filename = `proposal_${sanitizeFilename(s.shopName)}_${s.presetKey}.png`;

    // On touch/mobile browsers with Web Share API file support, open native share sheet (Save to Photos / Instagram / LINE)
    const isTouchDevice =
      window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice && navigator.share && navigator.canShare) {
      try {
        const blob = dataUrlToBlob(latestDataUrl);
        const file = new File([blob], filename, { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `${s.shopName}様向け スマホHPイメージ`,
          });
          showToast("共有・保存メニューを開きました");
          return;
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    // Standard download fallback (PC / browsers without file share)
    const a = document.createElement("a");
    a.download = filename;
    a.href = latestDataUrl;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast("画像を保存しました！（iPhoneは画像長押しでも保存できます）");
  }

  async function copyDm() {
    try {
      await navigator.clipboard.writeText(els.dmOutput.value);
      showToast("文面をコピーしました！");
    } catch {
      els.dmOutput.select();
      document.execCommand("copy");
      showToast("文面をコピーしました！");
    }
  }

  // Event bindings
  els.presetGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".preset-btn");
    if (!btn) return;
    applyPreset(btn.dataset.preset);
  });

  els.btnResetPreset.addEventListener("click", () => {
    applyPreset(currentPresetKey);
    showToast("初期例文に戻しました");
  });

  const liveInputs = [
    els.shopName,
    els.areaText,
    els.headline,
    els.subcopy,
    els.badges,
    els.menus,
    els.ctaPrimary,
    els.ctaSecondary,
    els.dmCompliment,
    els.prospectContact,
    els.optShowHeaderBand,
    els.optShowAiBubble,
    els.optLineGreenCta,
    els.pricePlan,
  ];
  liveInputs.forEach((el) => {
    el.addEventListener("input", () => renderAll(false));
    el.addEventListener("change", () => renderAll(true));
  });

  els.partnerName.addEventListener("input", () => {
    try {
      localStorage.setItem(PARTNER_NAME_KEY, els.partnerName.value);
    } catch {}
    renderAll(false);
  });

  els.primaryColor.addEventListener("input", () => {
    els.primaryColorHex.value = els.primaryColor.value;
    renderAll(true);
  });
  els.primaryColorHex.addEventListener("input", () => {
    if (/^#[0-9a-fA-F]{6}$/.test(els.primaryColorHex.value.trim())) {
      els.primaryColor.value = els.primaryColorHex.value.trim();
      renderAll(true);
    }
  });
  els.accentColor.addEventListener("input", () => {
    els.accentColorHex.value = els.accentColor.value;
    renderAll(true);
  });
  els.accentColorHex.addEventListener("input", () => {
    if (/^#[0-9a-fA-F]{6}$/.test(els.accentColorHex.value.trim())) {
      els.accentColor.value = els.accentColorHex.value.trim();
      renderAll(true);
    }
  });

  els.dmTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".dm-tab");
    if (!btn) return;
    currentDmMode = btn.dataset.mode;
    els.dmTabs.querySelectorAll(".dm-tab").forEach((t) => {
      t.classList.toggle("active", t === btn);
    });
    els.dmOutput.value = generateDmText(currentDmMode);
  });

  els.btnRegenerateDm.addEventListener("click", () => {
    els.dmOutput.value = generateDmText(currentDmMode);
    showToast("最新の入力内容で文面を更新しました");
  });

  els.btnDownloadTop.addEventListener("click", saveOrSharePng);
  els.btnDownloadMain.addEventListener("click", saveOrSharePng);
  els.btnCopyDmTop.addEventListener("click", copyDm);
  els.btnCopyDmMain.addEventListener("click", copyDm);

  window.getPreviewDataUrl = () => latestDataUrl;

  // Boot
  try {
    const savedName = localStorage.getItem(PARTNER_NAME_KEY);
    if (savedName) els.partnerName.value = savedName;
  } catch {}

  preloadPresetImages().then(() => {
    applyPreset("seitai");
    try {
      if (localStorage.getItem(GATE_STORAGE_KEY) === "1") {
        unlockApp();
      } else {
        els.gateInput.focus();
      }
    } catch {
      els.gateInput.focus();
    }
    window.__PKIT_WEB_READY__ = true;
  });
})();
