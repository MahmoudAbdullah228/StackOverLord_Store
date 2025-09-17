/**
 * Trims the text to a specified length and adds ellipsis(...) if needed.
 * @param {string} text - The text to trim.
 * @param {number} maxLen - The maximum length of the trimmed text.
 * @returns {string} The trimmed text.
 */

export function ellipsisTxt(text: string, maxLen: number): string {
  return text.length > maxLen ? `${text.slice(0, maxLen)}...` : text;
}

export function ellipsisPrice(price: string): string {
  return price.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
