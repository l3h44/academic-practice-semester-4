function parseDate(value) {
  // Разбиваем строку даты на день, месяц и год.
  const parts = value.split(".");

  // Если частей не три, значит формат даты неправильный.
  if (parts.length !== 3) {
    return null;
  }

  // Преобразуем день, месяц и год из строк в числа.
  const day = Number(parts[0]);
  const month = Number(parts[1]);
  const year = Number(parts[2]);

  // В JavaScript месяцы считаются с нуля, поэтому из номера месяца вычитаем 1.
  const date = new Date(year, month - 1, day);

  // Проверяем, что дата реально существует.
  // Например, 29.02.2025 не должна считаться корректной датой.
  if (
    Number.isNaN(day) ||
    Number.isNaN(month) ||
    Number.isNaN(year) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  // Если все проверки пройдены, возвращаем объект даты.
  return date;
}

function getDaysUntilNewYear(date) {
  // Создаем дату 31 декабря того же года, который ввел пользователь.
  const newYearDate = new Date(date.getFullYear(), 11, 31);

  // Количество миллисекунд в одних сутках.
  const millisecondsInDay = 24 * 60 * 60 * 1000;

  // Разницу между датами переводим из миллисекунд в дни.
  return Math.ceil((newYearDate - date) / millisecondsInDay);
}

function isLeapYear(year) {
  // Год високосный, если делится на 4 и не делится на 100,
  // либо если он делится на 400.
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function handleClick() {
  // Получаем элементы страницы, с которыми будет работать скрипт.
  const input = document.getElementById("dateInput");
  const daysResult = document.getElementById("daysResult");
  const leapResult = document.getElementById("leapResult");

  // Убираем лишние пробелы и пытаемся преобразовать ввод в дату.
  const date = parseDate(input.value.trim());

  // Если дата некорректная, выводим сообщение об ошибке и останавливаем функцию.
  if (!date) {
    daysResult.textContent = "Ошибка: введите корректную дату в формате дд.мм.гггг";
    leapResult.textContent = "";
    return;
  }

  const days = getDaysUntilNewYear(date);
  const year = date.getFullYear();

  // Выводим оба результата в отдельные блоки.
  daysResult.textContent = `До Нового года осталось дней: ${days}`;
  leapResult.textContent = isLeapYear(year) ? "Год високосный" : "Год не високосный";
}

// Назначаем обработчик: при нажатии на кнопку выполняется функция handleClick.
document.getElementById("checkButton").addEventListener("click", handleClick);
