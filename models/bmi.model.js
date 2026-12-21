function httpError(status, message) {
  return Object.assign(new Error(message), { status });
}
function toNumber(value) {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' && value.trim() !== '') return Number(value);
  return NaN;
}
function getCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}
function calculateBmi(weightInput, heightInput) {
  if (weightInput == null || heightInput == null || weightInput === '' || heightInput === '') {
    throw httpError(400, 'Weight and height are required.');
  }
  const weight = toNumber(weightInput);
  const height = toNumber(heightInput);
  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    throw httpError(400, 'Weight and height must be positive numbers.');
  }
  const bmi = weight / (height * height);
  return {
    bmi: Number(bmi.toFixed(2)),
    category: getCategory(bmi)
  };
}
module.exports = { calculateBmi };