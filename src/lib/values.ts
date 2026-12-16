/** Helpers for the values in props.json, which are text such as "$1,200 (Soft)*". */

/** True for "None" and "None*". */
export const isNone = (value: string) => /^none\*?$/i.test(value)

/** First number in a string. "None" is 0. */
export const firstNumber = (value: string) => Number(value.replace(/,/g, "").match(/\d+(\.\d+)?/)?.[0] ?? 0)
