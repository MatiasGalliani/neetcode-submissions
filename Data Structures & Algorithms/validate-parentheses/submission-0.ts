class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        let stack: string[] = [];
        let closeToOpen: Record<string, string> = {
            ")": "(",
            "}": "{",
            "]": "[",
        };

        for (const element of s) {
            if (element in closeToOpen) {
                if (stack.length > 0 && stack[stack.length - 1] === closeToOpen[element]) {
                    stack.pop();
                } else {
                    return false;
                }
            } else {
                stack.push(element);
            }
        }

        if (stack.length === 0) return true;

        return false;
    }
}
