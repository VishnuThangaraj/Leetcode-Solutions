/*

1844. Replace All Digits with Characters
https://leetcode.com/problems/replace-all-digits-with-characters/description/

*/

var replaceDigits = function (s) {
  let result = "";

  for (let index = 1; index < s.length; index += 2) {
    let prev = s[index - 1];
    let curr = s[index];

    result += prev + String.fromCharCode(prev.charCodeAt(0) + Number(curr));
  }

  result += s.length % 2 !== 0 ? s[s.length - 1] : "";

  return result;
};
