/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head: ListNode | null): ListNode | null {
        let curr: ListNode | null = head;
        let last: ListNode | null = null;

        while (curr !== null) {
            const next = curr.next;
            curr.next = last;
            last = curr
            curr = next
        }

        return last
    }
}
