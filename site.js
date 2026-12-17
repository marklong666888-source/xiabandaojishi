(() => {
  "use strict";

  const preview = document.querySelector("[data-preview]");
  if (preview) {
    const controls = preview.querySelector(".scene-controls");
    const buttons = [...controls.querySelectorAll("[data-pick]")];
    const scenes = [...preview.querySelectorAll("[data-scene]")];
    const caption = preview.querySelector("[data-caption]");
    const captions = { day: "今天也一起等下班", night: "倒计时归零，打卡下班" };

    for (const button of buttons) {
      button.addEventListener("click", () => {
        const sceneName = button.dataset.pick;
        for (const scene of scenes) scene.hidden = scene.dataset.scene !== sceneName;
        for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
        caption.textContent = captions[sceneName];
      });
    }
    controls.hidden = false;
  }

  const copyButton = document.querySelector("[data-copy-hash]");
  if (copyButton && typeof navigator.clipboard?.writeText === "function") {
    const checksum = document.getElementById("file-hash");
    const status = document.querySelector("[data-copy-status]");
    copyButton.hidden = false;
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(checksum.textContent.trim());
        status.textContent = "已复制 SHA-256。";
      } catch {
        const selection = window.getSelection();
        if (selection) {
          const range = document.createRange();
          range.selectNodeContents(checksum);
          selection.removeAllRanges();
          selection.addRange(range);
          status.textContent = "已选中校验值，可以手动复制。";
        } else {
          status.textContent = "可以手动选中并复制校验值。";
        }
      }
    });
  }

  const trailer = document.querySelector(".trailer");
  if (trailer) {
    const video = trailer.querySelector("video");
    trailer.addEventListener("toggle", () => {
      if (!trailer.open) video.pause();
    });
  }
})();
