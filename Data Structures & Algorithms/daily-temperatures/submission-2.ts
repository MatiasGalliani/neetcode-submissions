class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let res: number[] = [];
        let stack: number[] = [];

        temperatures.forEach(() => res.push(0))

        for (let i: number = 0; i < temperatures.length; i++) {
            while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
                let ind = stack.pop()
                let calc = i - ind
                res[ind] = calc
            }
            stack.push(i)
        }

        return res
    }
}
