class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let i: number = 0;
        let k: number = heights.length - 1
        let biggest: number = 0;

        while (i < k) {
            let base: number = k - i
            let height: number = Math.min(heights[i], heights[k])
            let area: number = base * height

            if (area > biggest || biggest === 0) {
                biggest = area
            }

            if (heights[i] > heights[k]) {
                k--
            } else {
                i++
            }
        }

        return biggest
    }
}
/*
two pointers:

height = [1,7,2,5,4,7,3,6]
*/