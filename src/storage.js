export const leer = (clave, defecto='') => { try { return localStorage.getItem(clave) ?? defecto } catch { return defecto } };
export const guardar = (clave, valor) => { try { localStorage.setItem(clave, String(valor)); return true } catch { return false } };
export const TOTAL_DIAS = 9;
export const DIAS_HABILITADOS = 3;
export const clavePaso = (dia,paso) => `cyber:recorrido:v2:${dia}:${paso}`;
export const terminado = (dia,paso) => leer(clavePaso(dia,paso)) === 'si';
export const diaDisponible = dia => Number.isInteger(dia) && dia >= 1 && dia <= DIAS_HABILITADOS && Array.from({length:dia-1},(_,i)=>i+1).every(i=>terminado(i,'quiz'));
export const diaLocal = f => `${f.getFullYear()}-${String(f.getMonth()+1).padStart(2,'0')}-${String(f.getDate()).padStart(2,'0')}`;
export function actualizarRacha() {
 const hoy=new Date(), ayer=new Date(hoy); ayer.setDate(ayer.getDate()-1);
 const ultimo=leer('lastDay'); let racha=Math.max(0,parseInt(leer('streak','0'),10)||0);
 if (ultimo !== diaLocal(hoy) && ultimo !== hoy.toDateString()) racha = (ultimo === diaLocal(ayer) || ultimo === ayer.toDateString()) ? racha+1 : 1;
 guardar('streak',racha); guardar('lastDay',diaLocal(hoy)); return racha;
}
