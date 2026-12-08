let check = false;

const elementA = document.getElementById("a");
const elementH = document.getElementById("h");
const elementR = document.getElementById("r");
const elementM = document.getElementById("m");
const elementResult = document.getElementById("result");

function verify() {
    const a = parseFloat(elementA.value);
    const h = parseFloat(elementH.value);
    const r = parseFloat(elementR.value);
    const m = parseFloat(elementM.value);

    const volumeCube = a ** 3;
    const volumeCylinder = Math.PI * r * r * h;

    const fitsCube = m <= volumeCube;
    const fitsCylinder = m <= volumeCylinder;
    const fitsBoth = fitsCube && fitsCylinder;

    elementResult.value =
        "Куб (V=" + volumeCube.toFixed(2) + "): " + (fitsCube ? "да" : "нет") + "; " +
        "цилиндр (V=" + volumeCylinder.toFixed(2) + "): " + (fitsCylinder ? "да" : "нет") + "; " +
        "обе: " + (fitsBoth ? "да" : "нет");
    check = true;
}

function send() {
    if (check) {
        document.getElementById("UserEnter").submit();
    } else {
        alert("Сначала нажмите «Проверить»");
    }
}

[elementA, elementH, elementR, elementM].forEach(function (el) {
    el.addEventListener("input", function () { check = false; });
});

document.getElementById("verify").addEventListener("click", verify);
document.getElementById("send").addEventListener("click", send);
