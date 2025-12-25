function j77(A) {
    let Q = jA();
    try {
        let B = Q.lstatSync(A);
        return `${B.dev}:${B.ino}`
    } catch {
        return null
    }
}

