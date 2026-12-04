const checkNum = (num: string, start: number, end: number) => {
    const digits: Set<string> = new Set("1234567890");

    while (start < end)
        if (!digits.has(num.charAt(start++))) { console.log(start); return false; }

    return true;
}

function discountPrices(sentence: string, discount: number): string {
    const words: string[] = sentence.split(" ");

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > 1 && words[i].charAt(0) === '$' && checkNum(words[i], 1, words[i].length)) {
            const v = parseInt(words[i].slice(1, words[i].length), 10);
            const discounted = v * (100 - discount) / 100;
            words[i] = `$${discounted.toFixed(2)}`;
        }
    }

    return words.join(" ");
};