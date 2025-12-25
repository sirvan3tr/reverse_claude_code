function jZ7({
    args: A,
    onDone: Q
}) {
    return d4A(t1()).then((B) => {
        let G = _Z7(A, B);
        if (!G) {
            Q(`Invalid output style: ${A}`);
            return
        }
        nB("localSettings", {
            outputStyle: G
        }), Q(`Set output style to ${V1.bold(G)}`)
    }), null
}

