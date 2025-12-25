async function F65(A, Q = []) {
    let B = {},
        G = aG0(A.path, ".mcp.json");
    if (G) B = {
        ...B,
        ...G
    };
    if (A.manifest.mcpServers) {
        let Z = A.manifest.mcpServers;
        if (typeof Z === "string")
            if (uR(Z)) {
                let Y = await g62(A, Z, Q);
                if (Y) B = {
                    ...B,
                    ...Y
                }
            } else {
                let Y = aG0(A.path, Z);
                if (Y) B = {
                    ...B,
                    ...Y
                }
            }
        else if (Array.isArray(Z))
            for (let Y of Z)
                if (typeof Y === "string")
                    if (uR(Y)) {
                        let J = await g62(A, Y, Q);
                        if (J) B = {
                            ...B,
                            ...J
                        }
                    } else {
                        let J = aG0(A.path, Y);
                        if (J) B = {
                            ...B,
                            ...J
                        }
                    }
        else B = {
            ...B,
            ...Y
        };
        else B = {
            ...B,
            ...Z
        }
    }
    return Object.keys(B).length > 0 ? B : void 0
}

