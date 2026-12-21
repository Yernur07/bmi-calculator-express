const form = document.getElementById('bmi-form');
const resultBox = document.getElementById('result');
const CATEGORY_CLASSES = {
  'Underweight': 'underweight',
  'Normal weight': 'normal',
  'Overweight': 'overweight',
  'Obese': 'obese'
};
function showResult(message, className) {
  resultBox.textContent = message;
  resultBox.className = `box ${className}`;
  resultBox.hidden = false;
}
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const weight = form.elements.weight.valueAsNumber;
  const height = form.elements.height.valueAsNumber;
  try {
    const response = await fetch('/calculate-bmi', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ weight, height })
    });
    const data = await response.json();
    if (!response.ok) {
      showResult(data.error, 'error');
      return;
    }
    showResult(`BMI: ${data.bmi.toFixed(2)} (${data.category})`, CATEGORY_CLASSES[data.category]);
  } catch (err) {
    showResult('Could not reach the server. Please try again.', 'error');
  }
});