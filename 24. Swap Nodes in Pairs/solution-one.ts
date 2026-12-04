class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}


function swapPairs(head: ListNode | null): ListNode | null {
    const dummy = new ListNode(0, head);

    let node = dummy;
    while (node) {
        const a = node.next;
        const b = a?.next ?? null;

        if (!a || !b) break;

        a.next = b.next;
        b.next = a;
        node.next = b;

        node = a;
    }

    return dummy.next;
};