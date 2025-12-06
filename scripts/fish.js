const URL = "https://retoolapi.dev/4Uy1L8/fisherizse";

export const getFishes = async () => {
    try {
        const response = await fetch(`${URL}`, {
            method: "GET"
        });
        const data = await response.json();
        return data;

    } catch (error) {
        alert(error.message);
    }
}

const getImgUrl = async (file) => {
    const IMGBB_API_KEY = "6334163a0374179bfb370aa8c864041d";
    const formData = new FormData();
    formData.append("key", IMGBB_API_KEY);
    formData.append("image", file);
    const response = await fetch("https://api.imgbb.com/1/upload", {
        method: "POST",
        body: formData,
    });
    const data = await response.json();

    if (!data.success) throw new Error("Image upload failed");
    return data.data.url;
}

export const addFish = async () => {
    const name = document.getElementById("name-input").value;
    const usage = document.getElementById("usage-input").value;
    const img = document.getElementById("image-input").files[0];
    const src = img ? await getImgUrl(img) : "./pix/random_fish.webp";
    try {
        const response = await fetch(`${URL}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                usage: usage,
                image: src
            }),
        });
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.log(error);
        alert(error.message)
    }
}

export const getFishData = async (name) => {
    const fishes = await getFishes();
    try {
        const selectedFish = fishes.filter(i => i.name === name)[0];
        if (!selectedFish) {
            return {
                status: "error",
                message: "This fish swom out of the database",
                input: fish
            }
        } else return {
            status: "ok",
            message: "Fishy found",
            name: name,
            id: selectedFish.id,
            usage: selectedFish.usage,
            src: selectedFish.image
        }
    } catch (error) {
        return {
            error: error,
            message: error.message
        }
    }
}

export const updateFishText = async (id, newValue) => {
    try {
        const response = await fetch(`${URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                usage: newValue,
            }),
        });
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.log(error);
        alert(error.message)
    }
};

export const updateFishImg = async (id, newImg) => {
    const src = await getImgUrl(newImg);
    try {
        const response = await fetch(`${URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                image: src,
            }),
        });
        const data = await response.json();
        return data;
    }
    catch (error) {
        console.log(error);
        alert(error.message)
    }
}