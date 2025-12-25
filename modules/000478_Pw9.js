function Pw9() {
    if (!ohA) ohA = ahA({
        writeFn: (A) => {
            let Q = dt();
            if (!jA().existsSync(GE1(Q))) jA().mkdirSync(GE1(Q));
            jA().appendFileSync(Q, A), Sw9()
        },
        flushIntervalMs: 1000,
        maxBufferSize: 100,
        immediateMode: S8A()
    }), B3(async () => ohA?.dispose());
    return ohA
}

