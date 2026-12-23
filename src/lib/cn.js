/** className birlashtiruvchi: falsy qiymatlar tashlab yuboriladi. */
export const cn = (...parts) => parts.filter(Boolean).join(" ");
