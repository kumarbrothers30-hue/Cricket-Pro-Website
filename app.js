const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const DEFAULT_COINS = 1250;
let coins = Number(localStorage.getItem('cricketProDemoCoins')) || DEFAULT_COINS;
let users = 3;

function showPage(id) {
  $$('.page').forEach((page) => page.classList.toggle('active', page.id === id));
  $$('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.page === id));
}

$$('.nav-item').forEach((button) => button.addEventListener('click', () => showPage(button.dataset.page)));
$$('[data-goto]').forEach((button) => button.addEventListener('click', () => showPage(button.dataset.goto)));

function renderCoins() {
  const formatted = coins.toLocaleString('en-IN');
  $('#coinTotal').textContent = formatted;
  $('#walletCoins').textContent = formatted;
  localStorage.setItem('cricketProDemoCoins', String(coins));
}

$('#addCoins')?.addEventListener('click', () => {
  coins += 100;
  renderCoins();
});
$('#resetCoins')?.addEventListener('click', () => {
  coins = DEFAULT_COINS;
  renderCoins();
});

$('#addUser')?.addEventListener('click', () => {
  const input = $('#newUser');
  const name = input.value.trim();
  if (!name) {
    alert('Please enter a demo user name.');
    input.focus();
    return;
  }

  const row = document.createElement('tr');
  [name, 'User'].forEach((value) => {
    const cell = document.createElement('td');
    cell.textContent = value;
    row.appendChild(cell);
  });
  const statusCell = document.createElement('td');
  const status = document.createElement('span');
  status.className = 'status active-status';
  status.textContent = 'Active';
  statusCell.appendChild(status);
  row.appendChild(statusCell);
  const actionCell = document.createElement('td');
  actionCell.textContent = 'Preview';
  row.appendChild(actionCell);
  $('#userRows').appendChild(row);

  users += 1;
  $('#userCount').textContent = String(users).padStart(2, '0');
  input.value = '';
});

$('#roleSelect')?.addEventListener('change', (event) => {
  const role = event.target.value;
  $('#roleName').textContent = role;
  $$('.admin-only').forEach((item) => {
    item.style.display = role === 'Admin' ? 'flex' : 'none';
  });
});

$$('[data-answer]').forEach((button) => button.addEventListener('click', () => {
  const correct = button.dataset.answer === 'correct';
  $('#quizResult').textContent = correct
    ? 'Correct! A cricket team has 11 players on the field.'
    : 'Not quite — try again!';
  $('#quizResult').style.color = correct ? '#167447' : '#a45b36';
}));

const bookingType = $('#bookingType');
const eventName = $('#eventName');
const bookingEvents = {
  'Cricket match': ['Weekend T20 Friendly (Demo)', 'Sunday  friendly match (Demo)'],
  'Cricket tournament': ['City Cricket Cup (Demo Tournament)', 'Junior Cricket League (Demo Tournament)']
};

function updateBookingEvents() {
  if (!bookingType || !eventName) return;
  const previous = eventName.value;
  eventName.replaceChildren();
  bookingEvents[bookingType.value].forEach((eventTitle) => {
    const option = document.createElement('option');
    option.value = eventTitle;
    option.textContent = eventTitle;
    eventName.appendChild(option);
  });
  if ([...eventName.options].some((option) => option.value === previous)) {
    eventName.value = previous;
  }
}

bookingType?.addEventListener('change', updateBookingEvents);

const bookingForm = $('#bookingForm');
bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const type = bookingType.value;
  const eventTitle = eventName.value;
  const team = $('#teamName').value.trim();
  const contact = $('#captainName').value.trim();
  $('#bookingResult').textContent =
    type + ' preview ready for ' + eventTitle + '. Team/participant: ' +
    team + '. Contact: ' + contact +
    '. This is only a local demo preview; no booking was sent.';
  bookingForm.reset();
  updateBookingEvents();
});

renderCoins();
