async function qr5(A) {
    let Q = t1();
    if (jc2 === Q && gW1 !== null) return gW1;
    let B = await g6("git", ["rev-parse", "--show-toplevel"], {
        timeout: 2000,
        abortSignal: A,
        cwd: Q
    });
    if (B.code !== 0) return null;
    return gW1 = B.stdout.trim(), jc2 = Q, gW1
}

