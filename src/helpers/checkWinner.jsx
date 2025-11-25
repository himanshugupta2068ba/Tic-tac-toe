function isWinner(board, player) {
    const wins = [
        // rows
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        // columns
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        // diagonals
        [0, 4, 8],
        [2, 4, 6]
    ];

    // iterate through all win patterns
    for (let pattern of wins) {
        const [a, b, c] = pattern;

        if (board[a] === player && board[b] === player && board[c] === player) {
            return true;
        }
    }

    return false;
}
export default isWinner;