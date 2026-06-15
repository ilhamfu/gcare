export function* generateCalendarItem(
  month: number,
  year: number,
  startWeekday: number,
) {
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const prevMonthLastDay = new Date(year, month - 1, 0);
  const nextMonth = new Date(year, month, 1);

  const prevRest = firstDay.getDay();
  const nextRest = 7 - (lastDay.getDay() % 7);

  for (let dates = prevRest; dates > 0; dates--) {
    yield {
      main: false,
      day: prevMonthLastDay.getDate() - dates + 1,
      month: prevMonthLastDay.getMonth() + 1,
      year: prevMonthLastDay.getFullYear(),
    };
  }

  for (let dates = 1; dates <= lastDay.getDate(); dates++) {
    yield {
      main: true,
      day: dates,
      month: firstDay.getMonth() + 1,
      year: firstDay.getFullYear(),
    };
  }

  for (let dates = 1; dates < nextRest; dates++) {
    yield {
      main: false,
      day: dates,
      month: nextMonth.getMonth() + 1,
      year: nextMonth.getFullYear(),
    };
  }
}
