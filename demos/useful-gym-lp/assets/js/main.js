document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (item) item.classList.toggle("is-open");
    });
  });

  const form = document.querySelector("#gym-demo-form");
  const status = document.querySelector("#gym-form-status");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent = "【確認用デモ】無料体験のお申し込みを受け付けました。本番では自動返信メール＋管理者通知が送信されます。";
      status.classList.add("is-visible");
      form.reset();
    });
  }
});
