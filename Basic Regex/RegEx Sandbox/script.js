const regexPattern = document.getElementById("pattern");
const stringToTest = document.getElementById("test-string");
const testButton = document.getElementById("test-btn");
const testResult = document.getElementById("result");

const caseInsensitiveFlag = document.getElementById("i");
const globalFlag = document.getElementById("g");

function getFlags() {
    let flags = "";
    if (caseInsensitiveFlag.checked) {
        flags += "i";
    }
    if (globalFlag.checked) {
        flags += "g";
    }
    return flags;
}

testButton.addEventListener("click", () => {
    const patternValue = regexPattern.value;
    const flags = getFlags();
    const text = stringToTest.innerText;

    if (!patternValue) {
        stringToTest.innerHTML = text;
        testResult.innerText = "no match";
        return;
    }

    const regex = new RegExp(patternValue, flags);
    const matchFlags = flags.includes("g") ? flags : `${flags}g`;
    const matchRegex = new RegExp(patternValue, matchFlags);
    const matches = text.match(matchRegex);

    if (!matches) {
        stringToTest.innerHTML = text;
        testResult.innerText = "no match";
        return;
    }

    stringToTest.innerHTML = text.replace(
        regex,
        (match) => `<span class="highlight">${match}</span>`,
    );

    testResult.innerText = flags.includes("g")
        ? matches.join(", ")
        : matches[0];
});
