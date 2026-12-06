function reorganizeString(s: string): string {
    if (s.length <= 1) return s;

    const letters = s.split("");
    const n = letters.length;
    const max = Math.ceil(n / 2);

    const mp: Map<string, number> = new Map();

    for (let i = 0; i < n; i++) {
        mp.set(letters[i], (mp.get(letters[i]) ?? 0) + 1);
    }

    const entries: [string, number][] =
        [...mp.entries()]
            .sort(
                (a, b) =>
                    (b[1] - a[1]) || (a[0].charCodeAt(0) - b[0].charCodeAt(0))
            );

    let x = 0, y = 1;
    for (let i = 0; i < entries.length; i++) {
        let [ch, count] = entries[i];

        if (count > max) return "";

        while (count > 0) {
            if (x < n) {
                letters[x] = ch;
                x += 2;
            } else {
                letters[y] = ch;
                y += 2;
            }
            count--;
        }
    }

    return letters.join("");
};