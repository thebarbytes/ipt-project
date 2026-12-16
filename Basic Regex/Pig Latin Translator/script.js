function translatePigLatin(str) {
    const vowels = ["a", "e", "i", "o", "u"];
    const lower = str.toLowerCase();

    // Begins with a vowel
    if (vowels.includes(lower[0])) {
        return str + "way";
    }

    // Find index of the first vowel
    const firstVowelIndex = [...lower].findIndex((char) =>
        vowels.includes(char),
    );

    // No vowels found
    if (firstVowelIndex === -1) {
        return str + "ay";
    }

    // Begins with a consonant or consonant cluster
    const prefix = str.slice(0, firstVowelIndex);
    const rest = str.slice(firstVowelIndex);
    return rest + prefix + "ay";
}

console.log(translatePigLatin("Hello World!"));
console.log(translatePigLatin("This is a string!"));
