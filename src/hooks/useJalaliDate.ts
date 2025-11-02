import jalaali from "jalaali-js";

export const toJalali = (gregorianDate: string): string => {
  const date = new Date(gregorianDate);
  const j = jalaali.toJalaali(date);
  return `${j.jd}-${String(j.jm).padStart(2, "0")}-${String(j.jy).padStart(4, "0")}`;
};
