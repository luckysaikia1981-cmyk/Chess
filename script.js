const chessFacts = [
    "The word 'Checkmate' comes from the Persian phrase 'Shah Mat' which means 'the King is dead'.",
    "The longest possible chess game involves 5,949 moves.",
    "The first mechanical chess clock was invented in 1883.",
    "The number of possible unique chess games is greater than the number of atoms in the observable universe."
];

function changeFact() {
    const randomNum = Math.floor(Math.random() * chessFacts.length);
    document.getElementById('fact-text').innerText = chessFacts[randomNum];
}
changeFact(); // Run once when page loads

async function getChessStats() {
    const name = document.getElementById('player-input').value.trim().toLowerCase();
    const output = document.getElementById('stats-output');
    if (!name) return;

    output.innerHTML = "Searching...";
    try {
        // Chess.com strictly mandates your active email address inside the verification headers
        const requestSettings = {
            method: 'GET',
            headers: {
                'User-Agent': 'ChessCentralMobileApp/1.0 (Contact: luckysaikia1981@gmail.com)'
            }
        };

        const res = await fetch(`https://chess.com{name}/stats`, requestSettings);
        if (!res.ok) throw new Error("Player not found");
        const data = await res.json();
        
        let info = `<h3>Stats for ${name}</h3>`;
        if (data.chess_rapid && data.chess_rapid.last) {
            info += `<p>🟢 Rapid Rating: <strong>${data.chess_rapid.last.rating}</strong></p>`;
        } else {
            info += `<p>🟢 Rapid Rating: Unrated</p>`;
        }
        if (data.chess_blitz && data.chess_blitz.last) {
            info += `<p>⚡ Blitz Rating: <strong>${data.chess_blitz.last.rating}</strong></p>`;
        } else {
            info += `<p>⚡ Blitz Rating: Unrated</p>`;
        }
        output.innerHTML = info;
    } catch (err) {
        output.innerHTML = "<p style='color:#ff6b6b;'>User not found. Try exact names like 'hikaru' or 'erik'</p>";
    }
}
