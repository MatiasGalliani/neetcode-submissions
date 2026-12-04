class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        let i: number = 0;
        let j: number = numbers.length - 1;        

        while (i < j) {
            let sum: number = numbers[i] + numbers[j]

            if (sum > target) {
                j--
            } else if (sum < target) {
                i++
            } else {
                return [i + 1, j + 1]
            }
        }
    }

    /*
        given an array of int numbers, sorted in ascending order

        return the indexes of two numbers, 1-indexed, such that they sum the target value, and these numbers need to be different than each other
    */
}
