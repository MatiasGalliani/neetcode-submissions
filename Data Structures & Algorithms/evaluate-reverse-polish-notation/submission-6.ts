class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        let stack: number[] = [];
        const symbolSet = new Set<string>(["+", "*", "/", "-"]);

        function operate(n1: number, n2: number, symbol: string): number {
            let result: number;

            if (symbol === "*") {
                result = n1 * n2;
            } else if (symbol === "+") {
                result = n1 + n2;
            } else if (symbol === "-") {
                result = n2 - n1;
            } else {
                result = Math.trunc(n2 / n1);
            }

            return result;
        }

        for (const element of tokens) {
            if (symbolSet.has(element) && stack.length >= 2) {
                const n1 = stack.pop()
                const n2 = stack.pop()
                const arit = operate(n1, n2, element)
                stack.push(arit)
            } else {
                stack.push(Number(element));
            }
        }

        return stack[0];
    }
}

/*
stack problem:

*/
