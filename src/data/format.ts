export const fmtRub = (n: number): string => n.toLocaleString('ru-RU');

export const money = (n: number): string => `${fmtRub(n)} ₽`;

export const signedMoney = (n: number): string =>
  `${n < 0 ? '−' : ''}${fmtRub(Math.abs(n))} ₽`;
