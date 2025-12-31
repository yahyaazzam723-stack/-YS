// اهتزاز خفيف عند الحساب
function pulse(elementId) {
    const el = document.getElementById(elementId);
    el.style.transform = "scale(1.08)";
    setTimeout(() => el.style.transform = "scale(1)", 200);
}

// تعديل دوالك
function convToNew() {
    let oldV = oldIn.value;
    if(oldV) {
        let res = Math.round(oldV / 100);
        newIn.value = res;
        quickRes.innerText = res.toLocaleString() + " ليرة جديدة";
        pulse("quickRes");
    } else resetQuick();
}

function convToOld() {
    let newV = newIn.value;
    if(newV) {
        let res = Math.round(newV * 100);
        oldIn.value = res;
        quickRes.innerText = res.toLocaleString() + " ليرة قديمة";
        pulse("quickRes");
    } else resetQuick();
}

function calculateSplit() {
    let inputVal = parseFloat(totalInput.value) || 0;
    let ratio = ratioRange.value;
    percentDisplay.innerText = ratio + "%";

    if (currentMode === 'NEW') {
        let payNew = inputVal * (ratio / 100);
        let payOld = (inputVal - payNew) * 100;
        resVal1.innerText = Math.round(payNew).toLocaleString() + " جديد";
        resVal2.innerText = Math.round(payOld).toLocaleString() + " قديم";
    } else {
        let payOld = inputVal * (ratio / 100);
        let payNew = (inputVal - payOld) / 100;
        resVal1.innerText = Math.round(payOld).toLocaleString() + " قديم";
        resVal2.innerText = Math.round(payNew).toLocaleString() + " جديد";
    }
    pulse("resVal2");
}
