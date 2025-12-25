function vFA(A) {
    let Q = Buffer.from(A, "utf-8"),
        B = Buffer.alloc(4);
    B.writeUInt32LE(Q.length, 0), process.stdout.write(B), process.stdout.write(Q)
}
