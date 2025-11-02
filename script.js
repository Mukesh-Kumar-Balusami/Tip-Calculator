function calculateTip() {
    const billAmount = parseFloat(document.getElementById("bill-amount-input").value);
    const rating = parseFloat(document.getElementById("service-rating-select").value);
    const people = parseFloat(document.getElementById("number-of-people").value);

    // VALIDATION
    if (isNaN(billAmount) || billAmount <= 0) {
        alert("Please enter a valid bill amount");
        return;
    }
    if (people < 1) {
        alert("Please enter atleast 1 person");
        return;
    }
    // Calculate the values
    const tipAmount = billAmount * (rating / 100);
    const totalBill = billAmount + tipAmount;
    const perPersonBill = totalBill / people;
    const tipPerPerson = tipAmount / people;

    document.getElementById("tip-amount-value").textContent = `${tipAmount.toFixed(2)}`;
    document.getElementById("total-bill-value").textContent = `${totalBill.toFixed(2)}`;
    document.getElementById("per-person-value").textContent = `${perPersonBill.toFixed(2)}`;
    document.getElementById("tip-per-person-value").textContent = `${tipPerPerson.toFixed(2)}`;
}

document.getElementById("split-button").addEventListener("click", calculateTip);

// Calculate Based on input changed - Query Selector
const allEle = document.querySelectorAll('input,select').forEach((elements) => {
    document.addEventListener("input", calculateTip);    
})