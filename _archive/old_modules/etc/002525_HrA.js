function HrA(A, Q, B) {
    MT0(A, Q, B), fT0()?.add(A, {
        model: B
    }), jEA()?.add(Q.input_tokens, {
        type: "input",
        model: B
    }), jEA()?.add(Q.output_tokens, {
        type: "output",
        model: B
    }), jEA()?.add(Q.cache_read_input_tokens ?? 0, {
        type: "cacheRead",
        model: B
    }), jEA()?.add(Q.cache_creation_input_tokens ?? 0, {
        type: "cacheCreation",
        model: B
    })
}
