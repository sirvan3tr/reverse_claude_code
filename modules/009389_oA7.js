function oA7(A) {
    switch (A) {
        case "running":
        case "pending":
            return G1.pointer;
        case "completed":
            return G1.tick;
        case "failed":
        case "killed":
            return G1.cross;
        default:
            return G1.bullet
    }
}

