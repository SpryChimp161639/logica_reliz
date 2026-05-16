function handleOrder() {
  const button = event.target;
  button.disabled = true;
  button.textContent = 'Обробка...';

  setTimeout(() => {
    showError('щось пішло не так<br>помилка з\'єднання з сервером');
    button.disabled = false;
    button.textContent = 'замовити';
  }, 2000);
}

function handleCheck() {
  const button = event.target;
  button.disabled = true;
  button.textContent = 'Перевірка...';

  setTimeout(() => {
    showError('не знайдено таке замовлення');
    button.disabled = false;
    button.textContent = 'перевірити готовність';
  }, 2000);
}

function showError(message) {
  const container = document.getElementById('error-container');
  const messageDiv = document.getElementById('error-message');
  messageDiv.innerHTML = message;
  container.style.display = 'block';
}

function hideError() {
  const container = document.getElementById('error-container');
  container.style.display = 'none';
}