document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".nav-mobile");
  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      mobileNav.classList.toggle("is-open");
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mobileNav.classList.remove("is-open"));
    });
  }

  const form = document.querySelector("#corp-demo-form");
  const status = document.querySelector("#corp-form-status");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent = "【確認用デモ】お問い合わせを受け付けました。本番ではご指定の法人メールアドレス宛へ即時通知されます。";
      status.classList.add("is-visible");
      form.reset();
    });
  }

  // AI Chatbot Demo Widget
  const fab = document.querySelector("#chat-fab");
  const panel = document.querySelector("#chat-panel");
  const closeBtn = document.querySelector("#chat-close");
  const log = document.querySelector("#chat-log");

  const answers = {
    price: "料金の目安は、業務改善スポット相談 5万円〜、月額顧問・自動化支援 8万円〜（税込）です。課題に合わせて個別にお見積りします。",
    flow: "①無料オンラインヒアリング（30分） → ②現状業務の可視化とお見積り → ③テスト導入 → ④本番運用、の4ステップで進めます。",
    ai: "はい、このチャットボットのように自社サイトや社内マニュアルへ24時間応答するAIボット導入も一気通貫で対応可能です。"
  };

  if (fab && panel && closeBtn && log) {
    fab.addEventListener("click", () => panel.classList.toggle("is-open"));
    closeBtn.addEventListener("click", () => panel.classList.remove("is-open"));
    document.querySelectorAll("[data-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-q");
        const u = document.createElement("div");
        u.className = "chat-msg chat-msg--user";
        u.textContent = btn.textContent;
        log.appendChild(u);

        const b = document.createElement("div");
        b.className = "chat-msg chat-msg--bot";
        b.textContent = answers[key] || "お気軽にお問い合わせフォームよりご相談ください。";
        log.appendChild(b);
        log.scrollTop = log.scrollHeight;
      });
    });
  }
});
