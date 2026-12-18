class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        let stack: number[] = [];
        let output: number[] = Array(temperatures.length).fill(0);

        for (let i: number = 0; i < temperatures.length; i++) {
            if (stack.length > 0) {
                while (
                    stack.length > 0 &&
                    temperatures[i] > temperatures[stack[stack.length - 1]]
                ) {
                    const prevIndex = stack.pop()!;
                    output[prevIndex] = i - prevIndex;
                }
            }

            stack.push(i);
        }

        return output;
    }
}
