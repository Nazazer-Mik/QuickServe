const MONTHS = ["Jan", "Feb"];

export class ServerTime {
  // uptime is measured in minutes here
  public static convertUptimeToBig(uptime: number) {
    const DAY_MINUTES = 60 * 24;
    const days = Math.floor(uptime / DAY_MINUTES);
    const hours = Math.floor((uptime - days * DAY_MINUTES) / 60);
    const minutes = uptime - days * DAY_MINUTES - hours * 60;

    return (
      <>
        {String(days).padStart(2, "0")} D <br />
        {String(hours).padStart(2, "0")} H <br />
        {String(minutes).padStart(2, "0")} M
      </>
    );
  }

  public static convertDateToShort(date: Date) {
    const month = new Intl.DateTimeFormat("en-GB", { month: "short" }).format(
      date,
    );

    return `${date.getDate()} ${month} ${date.getFullYear()}`;
  }
}
