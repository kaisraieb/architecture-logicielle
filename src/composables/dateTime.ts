export default function formatDateTimer() {
  let d = new Date();
  return {
    day: d.getDate(),
    minutes: d.getMinutes(),
    seconds: d.getSeconds(),
    year: d.getFullYear(),
  };
}
