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
const inputPickPocket = document.getElementById("pickpocket");
const inputLockpick = document.getElementById("crochetage");
const inputClimbing = document.getElementById("escalade");
const inputAnimal = document.getElementById("animale");
const inputs = [
    inputCharisma,
    inputMagic,
    inputStrength,
    inputSpeech,
    inputAgility,
    inputChance,
    inputIntelligence,
    inputPickPocket,
    inputLockpick,
    inputClimbing,
    inputAnimal
];
const alignIntention = document.getElementById("intention");
const alignEgo = document.getElementById("ego");
const alignHonest = document.getElementById("honnetete");
const alignAggressive = document.getElementById("aggresif");
const alignLaw = document.getElementById("loi");
const alignments = [
    alignIntention,
    alignEgo,
    alignHonest,
    alignAggressive,
    alignLaw
];
const defaultAlign = 50;
let currentAlign = 50; // Default value
let alignText = "";

const alignementOpen = document.getElementById("alignement");
const alignementClose = document.getElementById("alignement-close-btn");
const alignmentBox = document.getElementById("alignment-box");
const alignmentImg = document.getElementById("alignImg");

const classSelector = document.getElementById("classe");
let currentClass = 999; // Random unused value, since 0 is used.

const outputMana = document.getElementById("mana");
const outputHunger = document.getElementById("faim");
const outputThirst = document.getElementById("soif");
const outputHealth = document.getElementById("vie");
const outputStealth = document.getElementById("discretion");
const outputMagic = document.getElementById("degats-magiques");
const outputMelee = document.getElementById("degats-cac");
const outputRange = document.getElementById("degats-portee");
const outputWeapon = document.getElementById("arme");

// Stat matrix, Each column is a class, each row is a stat, e.g [0][1] is warlord hunger
const statMatrix = [
    [ 0, 65, 60, 100, 20, 10, 100, 20 ],
    [ 100, 50, 45, 45, 60, 100, 30, 40 ],
    [ 55, 25, 20, 55, 80, 30, 85, 75 ],
    [ 25, 75, 70, 80, 15, 25, 80, 10 ],
    [ 40, 30, 25, 40, 65, 20, 55, 100 ],
];
// Array of hardcoded gear, this is essentially flavor text
const gearArray = [
    "Épée, bouclier", "Baguette magique", "Dague, sarbacane", "Hache de guerre", "Arc"
];
// Skill matrix, used to calculate point costs for the 4 special skills, e.g [0][3] is assassin pickpocket
const skillMatrix = [
    [6, 4, 3, 5, 6],
    [6, 6, 4, 6, 6],
    [4, 6, 3, 6, 6],
    [6, 4, 6, 6, 3],
]

// Function to reset the stat form and the displayed values
function resetStats() {
    document.getElementById("stat-form").reset();
    currentClass = 999;
    currentPoints = 30;
    displayPoints();
}

function resetAlignment() {
    alignmentBox.reset();
    currentAlign = defaultAlign;
    displayAlignment();
}

function displayPoints() {
    if (currentPoints < 0) {
        errorLabel.style.visibility = 'visible';
    } else {
        errorLabel.style.visibility = 'hidden';
    }
    pointsLabel.textContent = currentPoints;
}

function displayAlignment() {
    if (currentAlign < 20) {
        alignText = "Cruel";
        alignImg.src = "./assets/img/devil.png";
    } else if (currentAlign < 40) {
        alignText = "Fourbe";
        alignImg.src = "./assets/img/goblin.png";
    } else if (currentAlign < 60) {
        alignText = "Neutre";
        alignImg.src = "./assets/img/neutral.png";
    } else if (currentAlign < 80) {
        alignText = "Vertueux";
        alignImg.src = "./assets/img/smirk.png";
    } else {
        alignText = "Héroïque";
        alignImg.src = "./assets/img/hero.png";
    }
    console.log(alignText);
}

function updateSkillPoints() {
    if (currentClass >= 0 && currentClass <= 4) {
        currentPoints = totalPoints;
        let checkboxCounter = 0;

        inputs.forEach((inputTag) => {
            if (inputTag.type == "checkbox") {
                if (inputTag.checked == true) {
                    currentPoints = currentPoints - skillMatrix[checkboxCounter][currentClass];
                }
                checkboxCounter++;
            } else {
                let inputValue = inputTag.value;

                if (inputValue > 8) {
                    inputValue = 8;
                } else if (inputValue < 0) {
                    inputValue = 0;
                }

                currentPoints = currentPoints - inputValue;     
            }
        })
        displayPoints();
    }
}

function updateAlignment() {
    let currentAlignNum = defaultAlign;

    alignments.forEach((alignmentTag) => {
        let alignmentTagValue = Number(alignmentTag.value);

        currentAlignNum = currentAlignNum + alignmentTagValue;
    })

    currentAlignNum = currentAlignNum / 5
    currentAlign = currentAlignNum;
    console.log(currentAlignNum);
    displayAlignment()
}

function setStatValue(outputTag, value, suffix) {
    if (value < 10) {
      outputTag.style.width = "100%";
      outputTag.style.backgroundColor = "transparent";  
    } else {
        outputTag.style.width = value + "%";
        outputTag.style.backgroundColor = "rgb(146, 0, 0)";  
    }
    outputTag.textContent = value + suffix;
}

// A little verbose but whatever
function setAllValues(characterIndex) {
    setStatValue(outputMana, statMatrix[characterIndex][0], " MN");
    setStatValue(outputHunger, statMatrix[characterIndex][1], "%");
    setStatValue(outputThirst, statMatrix[characterIndex][2], "%");
    setStatValue(outputHealth, statMatrix[characterIndex][3], " HP");
    setStatValue(outputStealth, statMatrix[characterIndex][4], "%");
    setStatValue(outputMagic, statMatrix[characterIndex][5], "%");
    setStatValue(outputMelee, statMatrix[characterIndex][6], "%");
    setStatValue(outputRange, statMatrix[characterIndex][7], "%");
    outputWeapon.textContent = gearArray[characterIndex];
}

classSelector.addEventListener("change", () => {
    resetStats();
    let chosenClass = classSelector.value;

    switch(chosenClass) {
        case "troll_warlord":
            currentClass = 0;
            setAllValues(0);
            break;
        case "spectre":
            currentClass = 1;
            setAllValues(1);
            break;
        case "phantom_assassin_base":
            currentClass = 2;
            setAllValues(2);
            break;
        case "zuus":
            currentClass = 3;
            setAllValues(3);
            break;
        case "keeper_of_the_light":
            currentClass = 4;
            setAllValues(4);
            break;
        default:
    }
});

alignementOpen.addEventListener("click", () => {
    if (alignmentBox.style.display == "block") {
        alignmentBox.style.display = "";
    } else {
        alignmentBox.style.display = "block";
    }
});

alignementClose.addEventListener("click", () => {
    alignmentBox.style.display = "";
});

inputCharisma.addEventListener("input", updateSkillPoints);
inputMagic.addEventListener("input", updateSkillPoints);
inputStrength.addEventListener("input", updateSkillPoints);
inputSpeech.addEventListener("input", updateSkillPoints);
inputAgility.addEventListener("input", updateSkillPoints);
inputChance.addEventListener("input", updateSkillPoints);
inputIntelligence.addEventListener("input", updateSkillPoints);
inputPickPocket.addEventListener("input", updateSkillPoints);
inputLockpick.addEventListener("input", updateSkillPoints);
inputClimbing.addEventListener("input", updateSkillPoints);
inputAnimal.addEventListener("input", updateSkillPoints);

alignIntention.addEventListener("input", updateAlignment);
alignEgo.addEventListener("input", updateAlignment);
alignHonest.addEventListener("input", updateAlignment);
alignAggressive.addEventListener("input", updateAlignment);
alignLaw.addEventListener("input", updateAlignment);

// Init
document.getElementById("char-form").reset(); // Force full reset on page refresh
resetStats();
resetAlignment();
displayPoints();