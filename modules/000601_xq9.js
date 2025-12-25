function xq9(A) {
    let Q = ahA(A);
    return {
        write(B) {
            Q.write(JSON.stringify(B) + `
`)
        },
        flush: Q.flush,
        dispose: Q.dispose
    }
}

