function findNextNumber() {
    let number = parseFloat(document.getElementById("numberInput").value);

    if (isNaN(number)) {
        document.getElementById("result").innerText =
            "Please enter a valid number.";
        return;
    }

    let nextNumber = number + 1;

    document.getElementById("result").innerText =
        "Next Number: " + nextNumber;
}