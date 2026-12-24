class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        let posSp: number[][] = [];
        let stack: number[] = []

        for (let i = 0; i < position.length; i++) {
            posSp[i] = [position[i], speed[i]]
        }

        posSp.sort((a,b) => b[0] - a[0])

        console.log(posSp)

        for (const pair of posSp) {
            let arrTime = (target - pair[0]) / pair[1]
            stack.push(arrTime)

            if (stack.length >= 2 && arrTime <= stack[stack.length - 2]) {
                stack.pop()
            }
        }

        return stack.length
    }
}