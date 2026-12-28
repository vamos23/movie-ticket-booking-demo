const ROWS = ['A', 'B', 'C', 'D', 'E'];
const SEATS_IN_ROW = 8;
const TAKEN = ['A3', 'A4', 'B6', 'C1', 'C2', 'D5', 'E7', 'E8'];
const mine = new Set();

document.documentElement.style.setProperty('--main', SETTINGS.colour);
document.title = SETTINGS.heading;
document.getElementById('heading').textContent = SETTINGS.heading;
document.getElementById('version').textContent = SETTINGS.version;

const message = document.getElementById('message');
const hall = document.getElementById('hall');

for (const row of ROWS) {
  for (let number = 1; number <= SEATS_IN_ROW; number++) {
    const seat = row + number;
    const button = document.createElement('button');
    button.textContent = seat;
    button.disabled = TAKEN.includes(seat);
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => choose(seat, button);
    hall.append(button);
  }
}

function choose(seat, button) {
  message.classList.remove('refused');
  if (mine.has(seat)) {
    mine.delete(seat);
  } else if (canBook(mine.size + 1, SETTINGS.maxTickets)) {
    mine.add(seat);
  } else {
    message.classList.add('refused');
    message.textContent = 'Refused: only ' + SETTINGS.maxTickets + ' tickets in one booking.';
    return;
  }
  button.setAttribute('aria-pressed', String(mine.has(seat)));
  message.textContent = mine.size
    ? 'Your tickets: ' + mine.size + ' (' + [...mine].sort().join(', ') + ')'
    : 'Tap a seat to book it.';
}
