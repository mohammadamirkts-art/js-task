const ageInput = document.getElementById('ageInput');
const convertBtn = document.getElementById('convertBtn');
const resultDiv = document.getElementById('result');

const convertAge = () =>{
    const days = ageInput.value

    const result = days * 365

    resultDiv.innerText = `Your age is ${result}`
}

convertBtn.addEventListener('click', convertAge)