async function Dp0(A, Q, B) {
    try {
        return (await xx(["-l", "."], A, Q)).slice(0, B)
    } catch {
        return []
    }
}

