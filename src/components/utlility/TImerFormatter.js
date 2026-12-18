function TimeFormat(time) {
  const hours = Math.floor(time / 3600);
  const min = Math.floor((time % 3600) / 60);
  const sec = time % 60;
  const formattedMinutes = String(min).padStart(2, "0");
  const formattedSeconds = String(sec).padStart(2, "0");

  if (hours > 0) {
    return `${hours}:${formattedMinutes}:${formattedSeconds}`;
  }

  return `${formattedMinutes}:${formattedSeconds}`;
}
export default TimeFormat;
