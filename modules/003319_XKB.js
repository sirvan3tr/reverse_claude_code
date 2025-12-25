function* XKB(A) {
    if (YKB)
        for (let {
                segment: Q
            }
            of YKB.segment(A)) yield {
            value: Q,
            width: JKB(Q)
        };
    else
        for (let Q of A) yield {
            value: Q,
            width: JKB(Q)
        }
}

