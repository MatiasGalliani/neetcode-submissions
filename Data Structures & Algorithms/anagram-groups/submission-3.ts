class Solution {
    groupAnagrams(strs: string[]): string[][] {
        let eleMap = new Map<string, string[]>();
        let answer: string[][] = [];

        for (const element of strs) {
            const sortedElement = element.split("").sort().join("")
            let arr = eleMap.get(sortedElement) ?? [];
            arr.push(element)
            eleMap.set(sortedElement, arr)
        }

        for (const element of eleMap.values()) {
            answer.push(element)
        }

        return answer
    }
}

/*
example 1:

input: strs = ["act","pots","tops","cat","stop","hat"]
output: [["hat"], ["act, cat"], ["stop", "pots", "tops"]]
*/