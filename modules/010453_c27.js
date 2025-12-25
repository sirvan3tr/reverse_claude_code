async function c27(A) {
    try {
        let Q = await m27(A);
        return `${Q.dev}:${Q.ino}`
    } catch {
        return null
    }
}

