function W85(A) {
    let Q = [];

    function B(Z) {
        let {
            expanded: Y,
            missingVars: J
        } = zWA(Z);
        return Q.push(...J), Y
    }
    let G;
    switch (A.type) {
        case void 0:
        case "stdio": {
            let Z = A;
            G = {
                ...Z,
                command: B(Z.command),
                args: Z.args.map(B),
                env: Z.env ? Ye(Z.env, B) : void 0
            };
            break
        }
        case "sse":
        case "http":
        case "ws": {
            let Z = A;
            G = {
                ...Z,
                url: B(Z.url),
                headers: Z.headers ? Ye(Z.headers, B) : void 0
            };
            break
        }
        case "sse-ide":
        case "ws-ide":
            G = A;
            break;
        case "sdk":
            G = A;
            break;
        case "claudeai-proxy":
            G = A;
            break
    }
    return {
        expanded: G,
        missingVars: [...new Set(Q)]
    }
}

