const input = document.querySelector<HTMLInputElement>("#text")!;
const output = document.querySelector<HTMLParagraphElement>("#output")!;

document.querySelector<HTMLFormElement>("form")!.addEventListener("submit", (e) => {
  e.preventDefault();
  output.textContent = input.value; // textContent, not innerHTML: input is shown as plain text
});
