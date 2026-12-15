function translatePigLatin(str) {
    if (/^[aeiou]/i.test(str)) {
        return `${str}way`;
    }

    const consonantClusterMatch = str.match(/^[^aeiou]+/i);
    if (consonantClusterMatch) {
        const cluster = consonantClusterMatch[0];
        return `${str.slice(cluster.length)}${cluster}ay`;
    }

    return `${str}ay`;
}
