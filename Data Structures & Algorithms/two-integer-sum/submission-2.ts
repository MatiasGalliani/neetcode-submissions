class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        let numsMap = new Map<number, number>();

        for (let i: number = 0; i < nums.length; i++) {
            numsMap.set(nums[i], i)
        }

        for (let i: number = 0; i < nums.length; i++) {
            let complement: number = target - nums[i]

            if (numsMap.has(complement) && numsMap.get(complement) != i) {
                return [numsMap.get(complement), i]
            }
        }
    }
}

/*
dada una lista de numeros enteros llamada nums y un entero llamado target, devolver dos indices, que cumplan con las siguientes condiciones:

nums[i] + nums[j] == target
i != j

indice = [0, 1, 2, 3]

hay que devolver dos numeros, que deben ser dos indices que deben cumplir con esas condiciones.
*/