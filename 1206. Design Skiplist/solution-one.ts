class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val === undefined ? 0 : val)
        this.next = (next === undefined ? null : next)
    }
}

class Skiplist {
    readonly levels: ListNode[];

    constructor(readonly level: number = 16) {
        this.levels = new Array(level);
    }

    search(target: number): boolean {

    }

    add(num: number): void {

    }

    erase(num: number): boolean {

    }
}