const container = document.getElementById("toastContainer");

function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function createToast() {
    try {
        
        const res = await fetch("https://api.adviceslip.com/advice");
        const data = await res.json();
        const advice = data.slip.advice;

        const toast = document.createElement("div");
        toast.className = "toast";

        toast.innerHTML = `
            <button>X</button>
            ${advice}
        `;

        toast.querySelector("button").onclick = () => {
            toast.remove();
        };

        container.appendChild(toast);

        const lifeTime = random(3000, 7000);
        setTimeout(() => {
            toast.remove();
        }, lifeTime);

    } catch (e) {
        console.log("API chyba");
    }
}

function scheduleToast() {
    createToast();

    const next = random(2000, 5000);
    setTimeout(scheduleToast, next);
}

scheduleToast();