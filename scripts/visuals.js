import { getFishes } from "./fish.js";

export const printFishes = async () => {
    const fishes = await getFishes();
    const fishList = document.querySelector(".fish-list");
    fishList.innerHTML = "";
    fishes.forEach(fish => {
        const label = document.createElement("label");
        const input = document.createElement("input");
        const img = document.createElement("img");
        input.id = `${fish.name}`;
        input.setAttribute("type", "radio");
        input.setAttribute("name", "fish");
        input.tabIndex = 0;
        input.value = `${fish.name}`;
        label.htmlFor = `${input.id}`;
        img.src = fish.image
        img.setAttribute("alt", `${fish.name}`);
        label.appendChild(input);
        label.appendChild(img);
        fishList.appendChild(label);
    })
};

const editBtn = '<button tabindex="0" class="edit-btn" aria-label="Edit example sentence"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h357l-80 80H200v560h560v-278l80-80v358q0 33-23.5 56.5T760-120H200Zm280-360ZM360-360v-170l367-367q12-12 27-18t30-6q16 0 30.5 6t26.5 18l56 57q11 12 17 26.5t6 29.5q0 15-5.5 29.5T897-728L530-360H360Zm481-424-56-56 56 56ZM440-440h56l232-232-28-28-29-28-231 231v57Zm260-260-29-28 29 28 28 28-28-28Z"/></svg></button>';
const replaceIcon = '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M360-200h240l-79-103-58 69-39-52-64 86ZM320-80q-33 0-56.5-23.5T240-160v-320q0-33 23.5-56.5T320-560h320q33 0 56.5 23.5T720-480v320q0 33-23.5 56.5T640-80H320Zm0-80h320v-320H320v320ZM140-640q38-109 131.5-174.5T480-880q82 0 155.5 35T760-746v-134h80v240H600v-80h76q-39-39-90-59.5T480-800q-81 0-149.5 43T227-640h-87Zm180 480v-320 320Z"/></svg>'
const cancelBtn = '<button tabindex="0" class="cancel-btn" aria-label="Cancel"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="m336-280 144-144 144 144 56-56-144-144 144-144-56-56-144 144-144-144-56 56 144 144-144 144 56 56ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg></button>'

export const printFishData = (data) => {
    const output = document.querySelector("output");
    const result = document.querySelector(".result-text");
    const img = document.querySelector(".result-img");
    result.innerHTML = `<h2 class="fade">${DOMPurify.sanitize(data.name)}</h2>
    <article><p class="fade text-usage" data-fish-id="${data.id}">${DOMPurify.sanitize(data.usage)}</p>
    <span class="btn-container">${editBtn}</span></article>`;
    output.style.visibility = "visible";
    output.style.opacity = "1";
    img.innerHTML = `<img class="fade fish-image" src="${data.src}" data-fish-id="${data.id}" data-fish-name="${data.name}">
    <label for="replace-${data.id}" class="replace-label" aria-label="Replace image">${replaceIcon}
    <input id="replace-${data.id}" tabindex="0" type="file" aria-label="Replace image" />
    </label>
    `;
};

const createConfirmBtn = (box) => {
    const btn = document.createElement("button");
    btn.textContent = "Update";
    btn.tabIndex = 0;
    btn.id = "update-btn";
    box.appendChild(btn);
}

export const setEditFeature = () => {
    const box = document.querySelector(".result-text");
    const text = document.querySelector(".text-usage");
    text.contentEditable = true;
    text.classList.add("editable");
    text.focus();
    createConfirmBtn(box.querySelector("article"));
    document.querySelector(".btn-container").innerHTML = cancelBtn;
};

export const removeEditFeature = () => {
    const text = document.querySelector(".text-usage");
    text.contentEditable = false;
    text.classList.remove("editable");
    const btn = document.getElementById("update-btn");
    btn.remove();
    document.querySelector(".btn-container").innerHTML = editBtn;
}