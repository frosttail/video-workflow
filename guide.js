document.querySelectorAll("select[data-character]").forEach((select) => {
  select.addEventListener("change", () => {
    const image = document.getElementById(select.dataset.image);
    image.src = "media/" + select.dataset.character + "/" + select.value + ".webp";
    image.alt = select.closest("article").querySelector("h4").textContent
      + " · " + select.selectedOptions[0].textContent;
  });
});

const exampleVideo = document.getElementById("post-credit");
document.querySelectorAll("[data-seek]").forEach((button) => {
  button.addEventListener("click", () => {
    exampleVideo.currentTime = Number(button.dataset.seek);
    exampleVideo.focus({ preventScroll: true });
    exampleVideo.scrollIntoView({ block: "start" });
    exampleVideo.play().catch(() => {
      // Native controls remain available if the browser blocks playback.
    });
  });
});

document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = button.parentElement.querySelector("code");
    let copied = false;
    try {
      await navigator.clipboard.writeText(code.textContent);
      copied = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      if (copied) selection.removeAllRanges();
    }
    const message = copied ? "คัดลอกแล้ว" : "เลือกข้อความแล้ว กด Ctrl+C หรือ ⌘C";
    button.textContent = message;
    document.getElementById("copy-status").textContent = message;
  });
});
