const range = document.querySelector(".compare input");
range.addEventListener("input", () => {
  range.parentElement.style.setProperty("--split", range.value + "%");
});
