import { addFish, getFishData, updateFishImg, updateFishText } from "./fish.js";
import { applyTheme } from "./theme.js";
import { printFishData, printFishes, removeEditFeature, setEditFeature } from "./visuals.js";

let theme = localStorage.getItem("data-theme") || "abyss"
applyTheme(theme);

await printFishes();

document.getElementById("deep-blue").addEventListener("click", () => applyTheme("deep-blue"));
document.getElementById("abyss").addEventListener("click", () => applyTheme("abyss"));

document.querySelectorAll("input[name=fish]").forEach(fish => {
    fish.addEventListener("click", async () => {
        let selectedFish = await getFishData(fish.value);
        printFishData(selectedFish);
    });
});

const editTextEvents = async (e) => {
    if (e.target.type !== "submit") return;
    e.preventDefault();
    if (e.target.classList.contains("edit-btn")) {
        setEditFeature();
    } else if (e.target.classList.contains("cancel-btn")) {
        removeEditFeature();
    } else if (e.target.id === "update-btn") {
        const editedElement = document.querySelector(".text-usage");
        const id = editedElement.dataset.fishId;
        const newValue = editedElement.textContent;
        await updateFishText(id, newValue);
        removeEditFeature();
    }
};

const updateImageEvent = async (e) => {
    if (e.target.type === "file") {
        const newImg = e.target.files[0];
        if (!newImg) return;
        const imgElement = document.querySelector(".result-img img");
        const id = imgElement.dataset.fishId;
        const name = imgElement.dataset.fishName;
        await updateFishImg(id, newImg);
        let result = await getFishData(name);
        printFishData(result);
        printFishes();
    }
};

const output = document.querySelector("output");

output.addEventListener("change", updateImageEvent);
output.addEventListener("click", editTextEvents);

output.addEventListener("keydown", (e) => {
    if (e.type === "keydown" && e.key === "Escape") {
        removeEditFeature();
        return;
    }
});


document.querySelector(".add-fish").addEventListener("submit", async (e) => {
    e.preventDefault();
    await addFish();
    document.querySelector(".add-fish").reset();
    await printFishes();
}
)