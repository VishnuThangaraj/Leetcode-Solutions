/*

1844. Replace All Digits with Characters
https://leetcode.com/problems/replace-all-digits-with-characters/description/

*/

function replaceDigits(s: string): string {
  let result: string = "";

  for (let index: number = 1; index < s.length; index += 2) {
    let prev: string = s[index - 1];
    let curr: string = s[index];

    result += prev + String.fromCharCode(prev.charCodeAt(0) + Number(curr));
  }

  result += s.length % 2 !== 0 ? s[s.length - 1] : "";

  return result;
}
