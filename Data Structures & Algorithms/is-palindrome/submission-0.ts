class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        let compareArr: string[] = [];

        const isAlnum = (char: string): boolean => /^[a-z0-9]$/i.test(char);
 
        for (const element of s) {
            if (isAlnum(element)) {
                compareArr.push(element.toLowerCase())
            }
        }

        let i: number = 0;
        let k: number = compareArr.length - 1;

        while (i < k) {
            if (compareArr[i] !== compareArr[k]) {
                return false
            }

            i++
            k--
        }

        return true
    }
}
