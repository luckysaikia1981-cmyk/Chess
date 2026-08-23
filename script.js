async function getChessStats() {
    const name = document.getElementById('player-input').value.trim().toLowerCase();
    const output = document.getElementById('stats-output');
    if (!name) return;

    output.innerHTML = "Searching...";
    try {
        // Chess.com requires an identifier header so they know who is requesting data
        const headersSetting = {
            headers: {
                'User-Agent': 'ChessCentralMobileApp/1.0 (Contact: myemail@example.com)'
            }
        };

        const res = await fetch(`https://chess.com{name}/stats`, headersSetting);
        if (!res.ok) throw new Error("Player not found");
        const data = await res.json();
        
        let info = `<h3>Stats for ${name}</h3>`;
        if (data.chess_rapid) info += `<p>🟢 Rapid: ${data.chess_rapid.last.rating}</p>`;
        if (data.chess_blitz) info += `<p>⚡ Blitz: ${data.chess_blitz.last.rating}</p>`;
        output.innerHTML = info;
    } catch (err) {
        output.innerHTML = "<p style='color:red;'>User not found. Try exact usernames like 'hikaru' or 'erik'</p>";
    }
}
