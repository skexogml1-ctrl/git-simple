"use strict";
const input = document.querySelector("#text");
const output = document.querySelector("#output");
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    output.textContent = input.value; // textContent, not innerHTML: input is shown as plain text
});
