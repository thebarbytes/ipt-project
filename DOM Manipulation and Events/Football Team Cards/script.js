const footballTeam = {
    team: "Emerald United",
    year: 2024,
    headCoach: "Mateo Alvarez",
    players: [
        {
            name: "Leo Silva",
            position: "forward",
            isCaptain: false,
        },
        {
            name: "Tariq Mansour",
            position: "midfielder",
            isCaptain: true,
        },
        {
            name: "Kenji Takahashi",
            position: "defender",
            isCaptain: false,
        },
        {
            name: "Samir Haddad",
            position: "goalkeeper",
            isCaptain: false,
        },
        {
            name: "Nadia Okafor",
            position: "forward",
            isCaptain: false,
        },
    ],
};

const teamElement = document.getElementById("team");
const yearElement = document.getElementById("year");
const headCoachElement = document.getElementById("head-coach");
const playerCardsContainer = document.getElementById("player-cards");
const filterSelect = document.getElementById("players");

teamElement.textContent = footballTeam.team;
yearElement.textContent = footballTeam.year;
headCoachElement.textContent = footballTeam.headCoach;

function renderPlayerCards(selectedPosition = "all") {
    const filteredPlayers =
        selectedPosition === "all"
            ? footballTeam.players
            : footballTeam.players.filter(
                  ({ position }) => position === selectedPosition,
              );

    playerCardsContainer.innerHTML = filteredPlayers
        .map(({ name, position, isCaptain }) => {
            const captainPrefix = isCaptain ? "(Captain) " : "";
            return `
        <div class="player-card">
          <h2>${captainPrefix}${name}</h2>
          <p>Position: ${position}</p>
        </div>
      `;
        })
        .join("");
}

renderPlayerCards();

filterSelect.addEventListener("change", (event) => {
    renderPlayerCards(event.target.value);
});
