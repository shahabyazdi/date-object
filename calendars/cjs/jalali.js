const jalali = {
  name: "jalali",
  startYear: 1,
  yearLength: 365,
  epoch: 1948319,
  century: 14,
  weekStartDayIndex: 0,
  getMonthLengths(isLeap) {
    return [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, isLeap ? 30 : 29];
  },
  isLeap(year) {
    return ((year + 12) % 33) % 4 === 1;
  },
  getLeaps(currentYear) {
    if (currentYear === 0) return;

    let year = currentYear > 0 ? 1 : -1;

    let leaps = [],
      condition = () =>
        currentYear > 0 ? year <= currentYear : currentYear <= year,
      increase = () => (currentYear > 0 ? year++ : year--);

    while (condition()) {
      if (this.isLeap(year)) leaps.push(year);

      increase();
    }

    return leaps;
  },
  getDayOfYear({ month: { index }, day }) {
    return (index <= 6 ? index * 31 : 6 * 31 + (index - 6) * 30) + day;
  },
  getAllDays(date) {
    const { year } = date;

    return (
      this.yearLength * (year - 1) +
      this.leapsLength(year) +
      this.getDayOfYear(date)
    );
  },
  leapsLength(year) {
    // Number of leap years in [1, year). Must use the same 33-year rule as
    // isLeap(); the previous Birashk 2820-year formula disagreed for most years.
    if (year <= 1) return 0;

    const n = year - 1;
    const fullCycles = (n / 33) | 0;
    let count = fullCycles * 8;

    for (let y = fullCycles * 33 + 1; y <= n; y++) {
      if (this.isLeap(y)) count++;
    }

    return count;
  },
  guessYear(days, currentYear) {
    let year = ~~((days + 0.5) / 365.241);

    return year + (currentYear > 0 ? 1 : -1);
  },
};

module.exports = jalali;

