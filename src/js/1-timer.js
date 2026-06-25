import flatpickr from 'flatpickr';
import 'flatpickr/dist/flatpickr.min.css';
import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const input = document.querySelector('#datetime-picker');
const startBtn = document.querySelector('button[data-start]');
let targetDate = null;
let timerId = null;

startBtn.disabled = true;

flatpickr(input, {
  enableTime: true,
  time_24hr: true,
  defaultDate: new Date(),
  minuteIncrement: 1,
  onClose([selectedDate]) {
    if (selectedDate <= new Date()) {
      iziToast.error({
        message: 'Please choose a date in the future',
        position: 'topRight',
      });
      startBtn.disabled = true;
    } else {
      targetDate = selectedDate;
      startBtn.disabled = false;
    }
  },
});

startBtn.addEventListener('click', () => {
  startBtn.disabled = input.disabled = true;

  timerId = setInterval(() => {
    const diff = targetDate - new Date();

    if (diff <= 0) {
      clearInterval(timerId);
      input.disabled = false;
      return;
    }

    const time = convertMs(diff);

    document.querySelector('[data-days]').textContent = String(
      time.days
    ).padStart(2, '0');
    document.querySelector('[data-hours]').textContent = String(
      time.hours
    ).padStart(2, '0');
    document.querySelector('[data-minutes]').textContent = String(
      time.minutes
    ).padStart(2, '0');
    document.querySelector('[data-seconds]').textContent = String(
      time.seconds
    ).padStart(2, '0');
  }, 1000);
});

function convertMs(ms) {
  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(ms / day);
  const hours = Math.floor((ms % day) / hour);
  const minutes = Math.floor(((ms % day) % hour) / minute);
  const seconds = Math.floor((((ms % day) % hour) % minute) / second);

  return { days, hours, minutes, seconds };
}
