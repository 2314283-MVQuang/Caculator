let display = document.getElementById('display');
let currentInput = '0';

// Thêm ký tự vào màn hình
function input(value) {
  if (currentInput === '0') {
    currentInput = value;
  } else {
    currentInput += value;
  }
  display.innerText = currentInput;
}

// Xóa màn hình
function clearDisplay() {
  currentInput = '0';
  display.innerText = currentInput;
}

// Tính toán kết quả
function calculate() {
  try {
    let expression = currentInput.replace('^', '**'); // hỗ trợ lũy thừa
    let result = eval(expression);
    display.innerText = result;
    currentInput = result.toString();
  } catch {
    display.innerText = 'Error';
    currentInput = '0';
  }
}