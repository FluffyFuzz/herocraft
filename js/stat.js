const pointsLabel = document.getElementById("points");
const errorLabel = document.getElementById("erreur");
const totalPoints = 30;
let currentPoints = 30;

const inputCharisma = document.getElementById("charme");
const inputMagic = document.getElementById("resistance-magique");
const inputStrength = document.getElementById("resistance-physique");
const inputSpeech = document.getElementById("eloquence");
const inputAgility = document.getElementById("agilite");
const inputChance = document.getElementById("chance");
const inputIntelligence = document.getElementById("intelligence");
const inputs = [inputCharisma, inputMagic, inputStrength, inputSpeech, inputAgility, inputChance, inputIntelligence];

const classSelector = document.getElementById("classe");

const outputMana = document.getElementById("mana");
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
    [ 10, 65, 60, 100, 20, 10, 100, 20 ],
    [ 100, 50, 45, 45, 60, 100, 30, 40 ],
    [ 55, 25, 20, 55, 80, 30, 85, 75 ],
    [ 25, 75, 70, 80, 15, 25, 80, 10 ],
    [ 40, 30, 25, 40, 65, 20, 55, 100 ],
];

function updatePoints() {
    currentPoints = totalPoints;

    inputs.forEach((inputTag) => {
        let inputValue = inputTag.value;

        if (inputValue > 8) {
            inputValue = 8;
        } else if (inputValue < 0) {
            inputValue = 0;
        }

        currentPoints = currentPoints-inputValue;  
    })

    if (currentPoints < 0) {
        errorLabel.style.visibility = 'visible';
    } else {
        errorLabel.style.visibility = 'hidden';
    }

    pointsLabel.textContent = currentPoints;
}

function setStatValue(outputTag, value) {
    outputTag.style.width = value + "%";
    outputTag.textContent = value + "%";
}

// A little verbose but whatever
function setAllValues(characterIndex) {
    setStatValue(outputMana, statMatrix[characterIndex][0]);
    setStatValue(outputHunger, statMatrix[characterIndex][1]);
    setStatValue(outputThirst, statMatrix[characterIndex][2]);
    setStatValue(outputHealth, statMatrix[characterIndex][3]);
    setStatValue(outputStealth, statMatrix[characterIndex][4]);
    setStatValue(outputMagic, statMatrix[characterIndex][5]);
    setStatValue(outputMelee, statMatrix[characterIndex][6]);
    setStatValue(outputRange, statMatrix[characterIndex][7]);
}

classSelector.addEventListener("change", () => {
    let chosenClass = classSelector.value;

    switch(chosenClass) {
        case "troll_warlord":
            setAllValues(0);
            break;
        case "spectre":
            setAllValues(1);
            break;
        case "phantom_assassin_base":
            setAllValues(2);
            break;
        case "zuus":
            setAllValues(3);
            break;
        case "keeper_of_the_light":
            setAllValues(4);
            break;
        default:
    }
});

inputCharisma.addEventListener("input", updatePoints);
inputMagic.addEventListener("input", updatePoints);
inputStrength.addEventListener("input", updatePoints);
inputSpeech.addEventListener("input", updatePoints);
inputAgility.addEventListener("input", updatePoints);
inputChance.addEventListener("input", updatePoints);
inputIntelligence.addEventListener("input", updatePoints);

// Init
errorLabel.style.visibility = 'hidden';
pointsLabel.textContent = currentPoints;