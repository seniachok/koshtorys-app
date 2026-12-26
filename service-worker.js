
<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#1769aa">
  <link rel="manifest" href="manifest.json">
  <link rel="icon" href="icon-192.png">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <title>Кошторис робіт</title>

  <style>
    * {
      box-sizing: border-box;
    }

    :root {
      color-scheme: light;
      --page: #f2f4f7;
      --card: #ffffff;
      --text: #202124;
      --muted: #777777;
      --border: #dddddd;
      --header: #f1f3f4;
      --input-bg: #ffffff;
      --input-border: #cccccc;
    }

    body[data-theme="dark"] {
      color-scheme: dark;
      --page: #171a21;
      --card: #242936;
      --text: #f1f3f5;
      --muted: #aeb6c2;
      --border: #424958;
      --header: #303746;
      --input-bg: #303746;
      --input-border: #596273;
    }

    body {
      margin: 0;
      padding: 16px;
      font-family: Arial, sans-serif;
      background: var(--page);
      color: var(--text);
      transition: background .2s, color .2s;
    }

    .container {
      max-width: 900px;
      margin: auto;
      background: var(--card);
      padding: 22px;
      border-radius: 14px;
    }

    h1 {
      font-size: 25px;
      text-align: center;
      margin-bottom: 24px;
    }

    .top-bar {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 12px;
    }

    .theme-control {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      color: var(--muted);
    }

    select {
      padding: 9px 10px;
      border: 1px solid var(--input-border);
      border-radius: 7px;
      background: var(--input-bg);
      color: var(--text);
      font-size: 14px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th, td {
      padding: 11px 8px;
      border-bottom: 1px solid var(--border);
      text-align: left;
    }

    th {
      background: var(--header);
    }

    input {
      width: 85px;
      min-width: 0;
      padding: 10px 6px;
      border: 1px solid var(--input-border);
      border-radius: 7px;
      background: var(--input-bg);
      color: var(--text);
    }

    button {
      border: 0;
      border-radius: 8px;
      padding: 12px 16px;
      cursor: pointer;
      margin: 5px 3px;
      background: #1769aa;
      color: white;
      font-size: 14px;
    }

    button:disabled {
      opacity: .5;
      cursor: wait;
    }

    .excel {
      background: #218838;
    }

    .pdf {
      background: #c0392b;
    }

    .clear {
      background: #666;
    }

    .total {
      font-size: 23px;
      font-weight: bold;
      text-align: right;
      margin: 22px 0;
    }

    .muted {
      color: var(--muted);
    }

    .hidden {
      display: none !important;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-top: 15px;
    }

    .bottom-panel {
      background: var(--card);
    }

    .update-notice {
      background: #fff3cd;
      color: #664d03;
      border: 1px solid #ffecb5;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 15px;
      text-align: center;
    }

    body[data-theme="dark"] .update-notice {
      background: #493d20;
      color: #ffe6a0;
      border-color: #75602d;
    }

    .update-notice button {
      margin-top: 8px;
    }

    /* МОБИЛЬНЫЙ ИНТЕРФЕЙС */

    @media(max-width:600px) {
      body {
        padding: 7px 7px 0;
        height: 100vh;
        height: 100dvh;
        overflow: hidden;
      }

      .container {
        width: 100%;
        height: 100%;
        padding: 10px 10px 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        border-radius: 10px 10px 0 0;
      }

      .top-bar {
        flex-shrink: 0;
        margin-bottom: 5px;
      }

      h1 {
        flex-shrink: 0;
        font-size: 22px;
        margin-top: 8px;
        margin-bottom: 18px;
      }

      #updateNotice,
      #login {
        flex-shrink: 0;
      }

      /* Пустое сообщение не занимает место */
      #message:empty {
        display: none !important;
      }

      /* Сообщение показывается только при наличии текста */
      #message:not(:empty) {
        display: block;
        flex-shrink: 0;
        margin: 0;
        padding: 5px 0;
      }

      #app:not(.hidden) {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        overflow: hidden;
      }

      #role {
        flex-shrink: 0;
        margin: 0 0 8px;
      }

      .materials-scroll {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        overflow-x: auto;
        overscroll-behavior: contain;
        -webkit-overflow-scrolling: touch;
      }

      table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
      }

      thead th {
        position: sticky;
        top: 0;
        z-index: 2;
        background: var(--header);
      }

      th, td {
        padding: 9px 5px;
        font-size: 12px;
      }

      td input {
        width: 76px;
        padding: 9px 5px;
        font-size: 16px;
      }

      .bottom-panel {
        flex-shrink: 0;
        padding-top: 5px;
        padding-bottom: 0;
        margin-bottom: 0;
        border-top: 1px solid var(--border);
      }

      .total {
        font-size: 21px;
        text-align: center;
        margin: 3px 0 5px;
      }

      .actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 5px;
        margin-top: 3px;
      }

      .actions button {
        width: 100%;
        min-height: 43px;
        margin: 0;
        padding: 10px 5px;
        font-size: 13px;
      }

      .actions .clear {
        grid-column: 1 / -1;
      }
    }
  </style>
</head>

<body>
<div class="container">

  <div class="top-bar">
    <label class="theme-control">
      Тема:
      <select id="themeSelect">
        <option value="auto">Автоматично</option>
        <option value="light">Світла</option>
        <option value="dark">Темна</option>
      </select>
    </label>
  </div>

  <h1>КОШТОРИС РОБІТ</h1>

  <div style="text-align:center; font-size:12px; color:#888; margin-top:-10px; margin-bottom:15px;">
    Версія 1.0.1
  </div>

  <div id="updateNotice" class="update-notice hidden">
    <strong>Доступна нова версія програми!</strong>
    <br>
    <button onclick="confirmUpdate()">Оновити сторінку</button>
  </div>

  <div id="login">
    <p>Введіть пароль для входу</p>
    <input type="password" id="password" placeholder="Пароль">
    <button id="loginButton" onclick="login()">Увійти</button>
  </div>

  <div id="app" class="hidden">
    <p id="role" class="muted"></p>

    <div class="materials-scroll">
      <table>
        <thead>
          <tr id="headers"></tr>
        </thead>
        <tbody id="materials"></tbody>
      </table>
    </div>

    <div class="bottom-panel">
      <div class="total">
        Разом: <span id="total">0,00</span> грн
      </div>

      <div class="actions">
        <button class="excel" id="excelButton"
          onclick="downloadFile('xlsx')">
          Скачать Excel
        </button>

        <button class="pdf" id="pdfButton"
          onclick="downloadFile('pdf')">
          Скачать PDF
        </button>

        <button class="clear" onclick="clearCalculation()">
          Очистити
        </button>
      </div>
    </div>
  </div>

  <p id="message" class="muted"></p>
</div>

<!-- Связь с Google Apps Script -->
<iframe name="apiFrame" id="apiFrame"
  title="API" style="display:none"></iframe>

<form id="apiForm" method="POST" target="apiFrame"
  action="https://script.google.com/macros/s/AKfycbz8c9xbs3B-THsTBlzKr6TDRibrsFh5V4W7Hez26rsA0frhYhKVBLpMTCknwvTXwOV0/exec"
  style="display:none">

  <input type="hidden" name="requestId" id="apiRequestId">
  <input type="hidden" name="payload" id="apiPayload">
</form>

<script>
  // ==================================
  // ВЕРСИЯ ПРИЛОЖЕНИЯ
  // ==================================

  const APP_VERSION = '1.0.1';
  const APP_VERSION_KEY = 'koshtorys_app_version';

  function checkAppVersion() {
    const previousVersion = localStorage.getItem(APP_VERSION_KEY);

    if (!previousVersion) {
      localStorage.setItem(APP_VERSION_KEY, APP_VERSION);
      return;
    }

    if (previousVersion !== APP_VERSION) {
      document.getElementById('updateNotice')
        .classList.remove('hidden');
    }
  }

  function confirmUpdate() {
    localStorage.setItem(APP_VERSION_KEY, APP_VERSION);
    window.location.reload();
  }

  // ==================================
  // ТЕМА ОФОРМЛЕНИЯ
  // ==================================

  const THEME_KEY = 'koshtorys_theme';
  const themeSelect = document.getElementById('themeSelect');

  function applyTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'auto';
    themeSelect.value = savedTheme;

    let actualTheme = savedTheme;

    if (savedTheme === 'auto') {
      actualTheme = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches ? 'dark' : 'light';
    }

    document.body.dataset.theme = actualTheme;
  }

  themeSelect.addEventListener('change', function() {
    localStorage.setItem(THEME_KEY, themeSelect.value);
    applyTheme();
  });

  const colorScheme = window.matchMedia(
    '(prefers-color-scheme: dark)'
  );

  colorScheme.addEventListener('change', function() {
    if ((localStorage.getItem(THEME_KEY) || 'auto') === 'auto') {
      applyTheme();
    }
  });

  applyTheme();
  checkAppVersion();

  // ==================================
  // СВЯЗЬ С GOOGLE APPS SCRIPT API
  // ==================================

  let apiRequestCounter = 0;
  const pendingApiRequests = new Map();

  window.addEventListener('message', function(event) {
    const data = event.data;

    if (!data ||
        data.source !== 'koshtorys-api' ||
        !data.requestId) return;

    const pending = pendingApiRequests.get(data.requestId);
    if (!pending) return;

    clearTimeout(pending.timeout);
    pendingApiRequests.delete(data.requestId);

    if (data.response && data.response.success) {
      pending.resolve(data.response.data);
    } else {
      const message = data.response && data.response.error
        ? data.response.error
        : 'Невідома помилка API';

      pending.reject(new Error(message));
    }
  });

  function apiCall(action, params) {
    return new Promise(function(resolve, reject) {
      const requestId = 'req_' + Date.now() + '_' +
        (++apiRequestCounter);

      const timeout = setTimeout(function() {
        pendingApiRequests.delete(requestId);
        reject(new Error(
          'Сервер не відповідає. Спробуйте ще раз.'
        ));
      }, 45000);

      pendingApiRequests.set(requestId, {
        resolve: resolve,
        reject: reject,
        timeout: timeout
      });

      document.getElementById('apiRequestId').value = requestId;

      document.getElementById('apiPayload').value =
        JSON.stringify(Object.assign(
          { action: action },
          params || {}
        ));

      document.getElementById('apiForm').submit();
    });
  }

  // ==================================
  // ОСНОВНАЯ ЛОГИКА СМЕТЫ
  // ==================================

  let sessionToken = '';
  let userRole = '';
  let materialsData = [];
  let calculationRequests = {};

  let calculationId = createCalculationId();

  function createCalculationId() {
    return 'calc_' + Date.now() + '_' +
      Math.random().toString(36).slice(2);
  }

  // Вход
  function login() {
    const password = document.getElementById('password').value;
    const button = document.getElementById('loginButton');

    if (!password) {
      showMessage('Введіть пароль');
      return;
    }

    button.disabled = true;
    showMessage('Перевірка пароля...');

    apiCall('login', { password: password })
      .then(function(result) {
        sessionToken = result.token;
        userRole = result.role;

        document.getElementById('login').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');

        document.getElementById('role').textContent =
          userRole === 'ADMIN'
            ? 'Адміністратор'
            : 'Працівник';

        showMessage('');
        loadMaterials();
      })
      .catch(function(error) {
        button.disabled = false;
        showError(error);
      });
  }

  // Загрузка материалов
  function loadMaterials() {
    apiCall('getMaterials', { token: sessionToken })
      .then(showMaterials)
      .catch(showError);
  }

  // Отображение материалов
  function showMaterials(materials) {
    materialsData = materials;

    const tbody = document.getElementById('materials');
    const headers = document.getElementById('headers');

    tbody.innerHTML = '';
    headers.innerHTML = '';

    const headerNames = userRole === 'ADMIN'
      ? ['Матеріал', 'Кількість', 'Ціна, грн', 'Сума, грн']
      : ['Матеріал', 'Кількість', 'Сума, грн'];

    headerNames.forEach(function(text) {
      const th = document.createElement('th');
      th.textContent = text;
      headers.appendChild(th);
    });

    materials.forEach(function(item) {
      const row = document.createElement('tr');

      const name = document.createElement('td');
      name.textContent = item.name;
      row.appendChild(name);

      const quantityCell = document.createElement('td');
      const input = document.createElement('input');

      input.type = 'text';
      input.inputMode = 'decimal';
      input.value = '';
      input.placeholder = '0';
      input.dataset.id = item.id;

      quantityCell.appendChild(input);
      row.appendChild(quantityCell);

      if (userRole === 'ADMIN') {
        const priceCell = document.createElement('td');
        priceCell.textContent = Number(item.price).toFixed(2);
        row.appendChild(priceCell);
      }

      const sumCell = document.createElement('td');
      sumCell.className = 'sum';
      sumCell.textContent = '0.00';
      row.appendChild(sumCell);

      tbody.appendChild(row);

      input.addEventListener('input', function() {
        calculateRow(input, sumCell, item.id);
      });
    });
  }

  // Расчёт суммы позиции
  function calculateRow(input, sumCell, id) {
    const quantity = Number(input.value.replace(',', '.')) || 0;

    if (quantity < 0) {
      input.value = '';
      return;
    }

    const item = materialsData.find(function(x) {
      return String(x.id) === String(id);
    });

    if (!item) return;

    if (userRole === 'ADMIN') {
      const sum = (Number(item.price) || 0) * quantity;
      sumCell.textContent = sum.toFixed(2);
      updateTotal();
      return;
    }

    const requestId = (calculationRequests[id] || 0) + 1;
    calculationRequests[id] = requestId;

    apiCall('calculateItem', {
      token: sessionToken,
      id: id,
      quantity: quantity
    })
      .then(function(sum) {
        if (calculationRequests[id] !== requestId) return;

        sumCell.textContent = Number(sum).toFixed(2);
        updateTotal();
      })
      .catch(function(error) {
        if (calculationRequests[id] !== requestId) return;
        showError(error);
      });
  }

  // Сбор введённых количеств
  function collectItems() {
    const items = [];

    document.querySelectorAll('#materials input').forEach(function(input) {
      const quantity = Number(input.value.replace(',', '.')) || 0;

      if (quantity > 0) {
        items.push({
          id: input.dataset.id,
          quantity: quantity
        });
      }
    });

    return items;
  }

  // Общий итог
  function updateTotal() {
    let total = 0;

    document.querySelectorAll('#materials .sum').forEach(function(cell) {
      total += Number(cell.textContent) || 0;
    });

    document.getElementById('total').textContent =
      total.toFixed(2).replace('.', ',');
  }

  // Скачать Excel или PDF
  function downloadFile(format) {
    const items = collectItems();

    if (items.length === 0) {
      alert('Вкажіть кількість хоча б одного матеріалу');
      return;
    }

    setButtonsDisabled(true);
    showMessage('');

    apiCall('exportCalculation', {
      token: sessionToken,
      items: items,
      format: format,
      calculationId: calculationId
    })
      .then(function(result) {
        try {
          const binary = atob(result.base64);
          const bytes = new Uint8Array(binary.length);

          for (let i = 0; i < binary.length; i++) {
            bytes[i] = binary.charCodeAt(i);
          }

          const blob = new Blob([bytes], {
            type: result.mimeType
          });

          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');

          link.href = url;
          link.download = result.filename;

          document.body.appendChild(link);
          link.click();
          link.remove();

          setTimeout(function() {
            URL.revokeObjectURL(url);
          }, 60000);

          showMessage('');

        } catch (error) {
          showMessage(
            'Файл створено, але завантаження не вдалося: ' +
            error.message
          );
        }

        setButtonsDisabled(false);
      })
      .catch(function(error) {
        setButtonsDisabled(false);
        showError(error);
      });
  }

  // Очистка текущего расчёта
  function clearCalculation() {
    if (!confirm('Очистити поточний кошторис?')) return;

    document.querySelectorAll('#materials input').forEach(function(input) {
      input.value = '';

      const id = input.dataset.id;
      calculationRequests[id] =
        (calculationRequests[id] || 0) + 1;
    });

    document.querySelectorAll('#materials .sum').forEach(function(cell) {
      cell.textContent = '0.00';
    });

    calculationId = createCalculationId();

    updateTotal();
    showMessage('');
  }

  // Блокировка кнопок
  function setButtonsDisabled(disabled) {
    document.querySelectorAll('#app button').forEach(function(button) {
      button.disabled = disabled;
    });
  }

  // Сообщение
  function showMessage(message) {
    document.getElementById('message').textContent = message;
  }

  // Ошибка
  function showError(error) {
    showMessage('Помилка: ' + error.message);
  }

  // Вход по Enter
  document.getElementById('password')
    .addEventListener('keydown', function(event) {
      if (event.key === 'Enter') login();
    });
</script>

<script>
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
      navigator.serviceWorker.register('./service-worker.js');
    });
  }
</script>

</body>
</html>
