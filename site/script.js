const reactionButtons = document.querySelectorAll("[data-reaction]");
const reactionResult = document.querySelector(".reaction-result");
const reactionMessage = document.querySelector("#reaction-message");
const currentYear = document.querySelector("#current-year");

const messages = {
  "気になる": "「気になる」を選びました。興味を持った理由を聞いてみよう。",
  "使ってみたい": "「使ってみたい」を選びました。いつ、どこで使いたいか聞いてみよう。",
  "応援したい": "「応援したい」を選びました。次に見せる相手を決めよう。",
};

reactionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedReaction = button.dataset.reaction;

    reactionButtons.forEach((item) => {
      const isSelected = item === button;
      item.classList.toggle("is-selected", isSelected);
      item.setAttribute("aria-pressed", String(isSelected));
    });

    reactionResult.classList.add("has-reaction");
    reactionMessage.textContent = messages[selectedReaction];
  });
});

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

