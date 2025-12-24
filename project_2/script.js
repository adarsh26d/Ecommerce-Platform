const height = document.getElementById('height');
const weight = document.getElementById('weight');
const ans = document.getElementById('result');

function bmi() {
    const h = parseFloat(height.value);
    const w = parseFloat(weight.value);

    if (!h || !w) {
        ans.innerHTML = "Enter valid numbers fr 😭";
        return;
    }

    const result = w / (h * h);
    ans.innerHTML = result.toFixed(2);
}
