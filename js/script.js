// ===== GLOBAL ARRAY (REQUIRED) =====
const lootArray = [];

// ===== EVENT LISTENERS (REQUIRED) =====
document.getElementById("addLootBtn").addEventListener("click", addLoot);
document.getElementById("splitLootBtn").addEventListener("click", splitLoot);
document.getElementById("partySize").addEventListener("input", splitLoot);

// ===== ADD LOOT FUNCTION =====
function addLoot() {

    const nameInput = document.getElementById("lootName");
    const valueInput = document.getElementById("lootValue");
    const quantityInput = document.getElementById("lootQuantity");

    const error = document.getElementById("lootError");

    const name = nameInput.value.trim();
    const value = parseFloat(valueInput.value);
    const quantity = parseInt(quantityInput.value);


    error.textContent = "";

    // VALIDATION
    if (name === "") {
        error.textContent = "Loot name required";
        return;
    }

    if (isNaN(value) || value < 0) {
        error.textContent = "Invalid loot value";
        return;
    }

    // STORE OBJECT IN ARRAY
    const lootObject = {
    name: name,
    value: value,
    quantity: quantity
};

    lootArray.push(lootObject);

    // UPDATE UI
   updateUI();
   
    // CLEAR INPUTS
    nameInput.value = "";
    valueInput.value = "";
    quantityInput.value = 1;
}
function updateUI() {
    renderLoot();
    splitLoot();
}
// ===== RENDER FUNCTION =====
function renderLoot() {

    const lootRows = document.getElementById("lootRows");
    const totalDisplay = document.getElementById("totalLoot");
    const noLootMessage = document.getElementById("noLootMessage");

    lootRows.innerHTML = "";

    let total = 0;

    if (lootArray.length === 0) {
        noLootMessage.style.display = "block";
    } else {
        noLootMessage.style.display = "none";
    }

    for (let i = 0; i < lootArray.length; i++) {

        const item = lootArray[i];

        const row = document.createElement("div");
        row.className = "loot-row";

        const nameCell = document.createElement("div");
        nameCell.className = "loot-cell";
        nameCell.innerText = item.name;

        const valueCell = document.createElement("div");
        valueCell.className = "loot-cell";
        valueCell.innerText = item.value.toFixed(2);

        const quantityCell = document.createElement("div");
        quantityCell.className = "loot-cell";
        quantityCell.innerText = item.quantity;

        const actionCell = document.createElement("div");
        actionCell.className = "loot-cell";

        const removeBtn = document.createElement("button");
        removeBtn.innerText = "Remove";

        removeBtn.addEventListener("click", function () {
            removeLoot(i);
        });

        actionCell.appendChild(removeBtn);

        row.appendChild(nameCell);
        row.appendChild(valueCell);
        row.appendChild(quantityCell);
        row.appendChild(actionCell);

        lootRows.appendChild(row);

        total += item.value * item.quantity;
    }

    totalDisplay.textContent = total.toFixed(2);
}



// ===== SPLIT FUNCTION =====
function splitLoot() {

    const partySize = parseInt(document.getElementById("partySize").value);
    const error = document.getElementById("splitError");
    const results = document.getElementById("results");

    error.textContent = "";

    // EDGE CASES
    if (lootArray.length === 0) {
        results.classList.add("hidden");

    document.getElementById("finalTotal").textContent = "0.00";
    document.getElementById("perMember").textContent = "0.00";

    error.textContent = "No loot entered";
    return;
}

    if (isNaN(partySize) || partySize < 1) {
        error.textContent = "Invalid party size";
        return;
    }

    let total = 0;

    // LOOP REQUIRED
    for (let i = 0; i < lootArray.length; i++) {
        total += lootArray[i].value * lootArray[i].quantity;
    }

    const perMember = total / partySize;

    document.getElementById("finalTotal").textContent = total.toFixed(2);
    document.getElementById("perMember").textContent = perMember.toFixed(2);
    results.classList.remove("hidden");
}
function removeLoot(index) {
    lootArray.splice(index, 1);
    updateUI();
}


