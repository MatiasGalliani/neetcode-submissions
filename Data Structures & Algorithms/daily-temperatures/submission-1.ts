class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let res: number[] = []
        let stack: number[][] = [];
        temperatures.forEach(() => res.push(0))

        for (const [index, element] of temperatures.entries()) {
            while (stack.length > 0  && element > stack[stack.length - 1][0]) {
                let stackPair = stack.pop()
                let stackI = stackPair[1]
                res[stackI] = index - stackI
            }
            stack.push([element, index])
        }

        return res
    }
}
