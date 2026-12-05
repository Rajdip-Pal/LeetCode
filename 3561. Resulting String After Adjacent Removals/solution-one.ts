const abs_diff = (a: string, b: string): number => {
    const diff = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
    return Math.min(diff, 26 - diff);
}

function resultingString(s: string): string {
    const stack: string[] = new Array();

    for (let i = 0; i < s.length; i++) {
        if (stack.length === 0) stack.push(s.at(i)!);
        else {
            const last = stack.at(-1)!;
            const curr = s.at(i)!;

            if (abs_diff(curr, last) === 1) stack.pop();
            else stack.push(curr);
        }
    }

    return stack.join("");
};