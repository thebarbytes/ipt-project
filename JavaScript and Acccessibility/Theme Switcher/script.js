const themes = [
    {
        name: "daylight",
        message: "Daylight mode active — bright, crisp, and ready for focus.",
    },
    {
        name: "midnight",
        message: "Midnight mode active — low-glare dark tones engaged.",
    },
    {
        name: "forest",
        message: "Forest mode active — calm canopy greens applied.",
    },
];

const switcherButton = document.getElementById("theme-switcher-button");
const dropdownMenu = document.getElementById("theme-dropdown");
const menuItems = dropdownMenu.querySelectorAll('[role="menuitem"]');
const statusElement = document.querySelector('[aria-live="polite"]');

function closeDropdown() {
    dropdownMenu.hidden = true;
    switcherButton.setAttribute("aria-expanded", "false");
}

function openDropdown() {
    dropdownMenu.hidden = false;
    switcherButton.setAttribute("aria-expanded", "true");
}

switcherButton.addEventListener("click", () => {
    const isExpanded = switcherButton.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
        closeDropdown();
    } else {
        openDropdown();
    }
});

menuItems.forEach((item) => {
    item.addEventListener("click", () => {
        const selectedName = item.textContent.trim().toLowerCase();
        const matchedTheme = themes.find(
            (theme) => theme.name === selectedName,
        );

        if (matchedTheme) {
            themes.forEach((theme) => {
                document.body.classList.remove(`theme-${theme.name}`);
            });
            document.body.classList.add(`theme-${matchedTheme.name}`);
            statusElement.textContent = matchedTheme.message;
        }

        closeDropdown();
    });
});
