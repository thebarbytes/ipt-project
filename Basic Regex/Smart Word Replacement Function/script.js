function myReplace(str, before, after) {
    const isFirstCharUpper = /^[A-Z]/.test(before);
    const adjustedAfter = isFirstCharUpper
        ? after.charAt(0).toUpperCase() + after.slice(1)
        : after.charAt(0).toLowerCase() + after.slice(1);

    return str.replace(before, adjustedAfter);
}
