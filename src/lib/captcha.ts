export type Captcha = { a: number; b: number };

export function newCaptcha(rand: () => number = Math.random): Captcha {
  return { a: 1 + Math.floor(rand() * 9), b: 1 + Math.floor(rand() * 9) };
}

export function checkCaptcha(c: Captcha, answer: string): boolean {
  const n = Number(answer.trim());
  return answer.trim() !== "" && Number.isInteger(n) && n === c.a + c.b;
}
