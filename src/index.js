function shortestPath(grid) {
    const n = grid.length;
    const directions = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
    const queue = [];
    const visited = Array.from({length: n}, () => Array(n).fill(false));
    queue.push([0, 0, 0]);
    visited[0][0] = true;

    while (queue.length > 0) {
        const [x, y, distance] = queue.shift();
        if (x === n - 1 && y === n - 1) return distance;

        for (const [dx, dy] of directions) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < n && ny >= 0 && ny < n && !visited[nx][ny] && grid[nx][ny] === 0) {
                queue.push([nx, ny, distance + 1]);
                visited[nx][ny] = true;
            }
        }
    }

    return -1;
}
```

Kodni ishlatish uchun quyidagicha:

```javascript
const grid = [
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0]
];
console.log(shortestPath(grid)); // 6
