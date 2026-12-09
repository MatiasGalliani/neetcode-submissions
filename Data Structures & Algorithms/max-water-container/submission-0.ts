class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let i: number = 0;
        let k: number = heights.length - 1
        let biggest: number = null;

        while (i < k) {
            let base: number = k - i
            let height: number = Math.min(heights[i], heights[k])
            let area: number = base * height

            if (area > biggest || biggest === null) {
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

sort the height:
height = [1,7,2,5,4,7,3,6] => [1, 2, 3, 4, 5, 6, 7, 7]
*/