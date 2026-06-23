function convertHours() {
    const hoursInput = document.getElementById('hours').value;
    const resultBox = document.getElementById('resultBox');
    if (hoursInput === '' || hoursInput < 0) {
        alert('Please enter a valid number of hours.');
        return;
    }
    const seconds = hoursInput * 3600;

    document.getElementById('inputHours').innerText = hoursInput;
    
    document.getElementById('outputSeconds').innerText = seconds.toLocaleString();
    resultBox.style.display = 'block';
}