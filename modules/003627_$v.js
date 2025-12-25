function $v(A) {
    if (!jA1(A.destination)) return;
    switch (k(`Persisting permission update: ${A.type} to source '${A.destination}'`), A.type) {
        case "addRules": {
            k(`Persisting ${A.rules.length} ${A.behavior} rule(s) to ${A.destination}`), _A1({
                ruleValues: A.rules,
                ruleBehavior: A.behavior
            }, A.destination);
            break
        }
        case "addDirectories": {
            k(`Persisting ${A.directories.length} director${A.directories.length===1?"y":"ies"} to ${A.destination}`);
            let B = gB(A.destination)?.permissions?.additionalDirectories || [],
                G = A.directories.filter((Z) => !B.includes(Z));
            if (G.length > 0) {
                let Z = [...B, ...G];
                nB(A.destination, {
                    permissions: {
                        additionalDirectories: Z
                    }
                })
            }
            break
        }
        case "removeRules": {
            k(`Removing ${A.rules.length} ${A.behavior} rule(s) from ${A.destination}`);
            let G = (gB(A.destination)?.permissions || {})[A.behavior] || [],
                Z = new Set(A.rules.map(s5)),
                Y = G.filter((J) => !Z.has(J));
            nB(A.destination, {
                permissions: {
                    [A.behavior]: Y
                }
            });
            break
        }
        case "removeDirectories": {
            k(`Removing ${A.directories.length} director${A.directories.length===1?"y":"ies"} from ${A.destination}`);
            let B = gB(A.destination)?.permissions?.additionalDirectories || [],
                G = new Set(A.directories),
                Z = B.filter((Y) => !G.has(Y));
            nB(A.destination, {
                permissions: {
                    additionalDirectories: Z
                }
            });
            break
        }
        case "setMode": {
            k(`Persisting mode '${A.mode}' to ${A.destination}`), nB(A.destination, {
                permissions: {
                    defaultMode: A.mode
                }
            });
            break
        }
        case "replaceRules": {
            k(`Replacing all ${A.behavior} rules in ${A.destination} with ${A.rules.length} rule(s)`);
            let Q = A.rules.map(s5);
            nB(A.destination, {
                permissions: {
                    [A.behavior]: Q
                }
            });
            break
        }
    }
}

