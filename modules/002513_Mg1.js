function Mg1() {
    let A = EqA(mD()) + (ST0() ? " (costs may be inaccurate due to usage of unknown models)" : ""),
        Q = qD8();
    return V1.dim(`Total cost:            ${A}
Total duration (API):  ${SH(LO())}
Total duration (wall): ${SH(MEA())}
Total code changes:    ${R8A()} ${R8A()===1?"line":"lines"} added, ${_8A()} ${_8A()===1?"line":"lines"} removed
${Q}`)
}

