function uNA(A, Q) {
    let B = Math.min(A.x, Q.x),
        G = Math.min(A.y, Q.y),
        Z = Math.max(A.x + A.width, Q.x + Q.width),
        Y = Math.max(A.y + A.height, Q.y + Q.height);
    return {
        x: B,
        y: G,
        width: Z - B,
        height: Y - G
    }
}

