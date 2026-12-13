'''

1844. Replace All Digits with Characters
https://leetcode.com/problems/replace-all-digits-with-characters/description/

'''

class Solution:
    def replaceDigits(self, s: str) -> str:
        result = ""

        for index in range(1, len(s), 2):
            prev, curr = s[index-1], s[index]
            result += prev + (chr(ord(prev)+int(curr)))


        result += s[len(s)-1] if len(s) % 2 != 0 else ""

        return result
