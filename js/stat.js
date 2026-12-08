const classSelector = document.getElementById("classe");

const outputXp = document.getElementById("xp");
const outputHunger = document.getElementById("faim");
const outputThirst = document.getElementById("soif");
const outputHealth = document.getElementById("vie");
const outputStealth = document.getElementById("discretion");
const outputMagic = document.getElementById("degats-magiques");
const outputMelee = document.getElementById("degats-cac");
const outputRange = document.getElementById("degats-portee");

// Stat matrix
// Each column is a class, each row is a stat, e.g [0][1] is warlord hunger
const statMatrix = [
    [ 75, 65, 60, 100, 20, 10, 100, 20 ],
    [ 23, 50, 45, 45, 60, 100, 30, 40 ],
    [ 16, 25, 20, 55, 80, 30, 85, 75 ],
    [ 98, 75, 70, 80, 15, 25, 80, 10 ],
    [ 66, 30, 25, 40, 65, 20, 55, 100 ],
];

function setStatValue(outputTag, value) {
    outputTag.style.width = value + "%";
    outputTag.textContent = value + "%";
}

classSelector.addEventListener("change", (event) => {
    let chosenClass = classSelector.value;

    switch(chosenClass) {
        case "troll_warlord":
            setStatValue(outputXp, statMatrix[0][0]);
            setStatValue(outputHunger, statMatrix[0][1]);
            setStatValue(outputThirst, statMatrix[0][2]);
            setStatValue(outputHealth, statMatrix[0][3]);
            setStatValue(outputStealth, statMatrix[0][4]);
            setStatValue(outputMagic, statMatrix[0][5]);
            setStatValue(outputMelee, statMatrix[0][6]);
            setStatValue(outputRange, statMatrix[0][7]);
            break;
        case "spectre":
            setStatValue(outputXp, statMatrix[1][0]);
            setStatValue(outputHunger, statMatrix[1][1]);
            setStatValue(outputThirst, statMatrix[1][2]);
            setStatValue(outputHealth, statMatrix[1][3]);
            setStatValue(outputStealth, statMatrix[1][4]);
            setStatValue(outputMagic, statMatrix[1][5]);
            setStatValue(outputMelee, statMatrix[1][6]);
            setStatValue(outputRange, statMatrix[1][7]);
            break;
        case "phantom_assassin_base":
            setStatValue(outputXp, statMatrix[2][0]);
            setStatValue(outputHunger, statMatrix[2][1]);
            setStatValue(outputThirst, statMatrix[2][2]);
            setStatValue(outputHealth, statMatrix[2][3]);
            setStatValue(outputStealth, statMatrix[2][4]);
            setStatValue(outputMagic, statMatrix[2][5]);
            setStatValue(outputMelee, statMatrix[2][6]);
            setStatValue(outputRange, statMatrix[2][7]);
            break;
        case "zuus":
            setStatValue(outputXp, statMatrix[3][0]);
            setStatValue(outputHunger, statMatrix[3][1]);
            setStatValue(outputThirst, statMatrix[3][2]);
            setStatValue(outputHealth, statMatrix[3][3]);
            setStatValue(outputStealth, statMatrix[3][4]);
            setStatValue(outputMagic, statMatrix[3][5]);
            setStatValue(outputMelee, statMatrix[3][6]);
            setStatValue(outputRange, statMatrix[3][7]);
            break;
        case "keeper_of_the_light":
            setStatValue(outputXp, statMatrix[4][0]);
            setStatValue(outputHunger, statMatrix[4][1]);
            setStatValue(outputThirst, statMatrix[4][2]);
            setStatValue(outputHealth, statMatrix[4][3]);
            setStatValue(outputStealth, statMatrix[4][4]);
            setStatValue(outputMagic, statMatrix[4][5]);
            setStatValue(outputMelee, statMatrix[4][6]);
            setStatValue(outputRange, statMatrix[4][7]);
            break;
        default:
            console.log("uh oh");
    }
    
});