const textInput = document.getElementById("text-input");
const checkBtn = document.getElementById("check-btn");
const result = document.getElementById("result");

function isPalindrome(text) {
    const cleaned = text.toLowerCase().replace(/[^a-z0-9]/g, "");
    const reversed = cleaned.split("").reverse().join("");
    return cleaned === reversed;
}

checkBtn.addEventListener("click", () => {
    const text = textInput.value;

    if (text.trim() === "") {
        alert("Please input a value");
        return;
    }

    result.textContent = isPalindrome(text)
        ? `${text} is a palindrome.`
        : `${text} is not a palindrome.`;
});
