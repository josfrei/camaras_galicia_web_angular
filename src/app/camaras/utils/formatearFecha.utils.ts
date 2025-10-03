/*función para dar formato a la fecha
viene en formato ISO string,
así que primero hay que convertirla a Date antes de usar getHours(), getMinutes().....
*/
export function formatearFecha(fecha: string | Date): string {
  const f = typeof fecha === 'string' ? new Date(fecha) : fecha;
  const pad = (n: number) => n.toString().padStart(2, '0');

  const hh = pad(f.getHours());
  const mm = pad(f.getMinutes());
  const ss = pad(f.getSeconds());

  const dd = pad(f.getDate());
  const MM = pad(f.getMonth() + 1);
  const yyyy = f.getFullYear();

  return `${hh}:${mm}:${ss} ${dd}/${MM}/${yyyy}`;
}
