function WW(A, Q) {
    switch (Q.type) {
        case "setMode":
            return k(`Applying permission update: Setting mode to '${Q.mode}'`), {
                ...A,
                mode: Q.mode
            };
        case "addRules": {
            let B = Q.rules.map((Z) => s5(Z));
            k(`Applying permission update: Adding ${Q.rules.length} ${Q.behavior} rule(s) to destination '${Q.destination}': ${JSON.stringify(B)}`);
            let G = Q.behavior === "allow" ? "alwaysAllowRules" : Q.behavior === "deny" ? "alwaysDenyRules" : "alwaysAskRules";
            return {
                ...A,
                [G]: {
                    ...A[G],
                    [Q.destination]: [...A[G][Q.destination] || [], ...B]
                }
            }
        }
        case "replaceRules": {
            let B = Q.rules.map((Z) => s5(Z));
            k(`Replacing all ${Q.behavior} rules for destination '${Q.destination}' with ${Q.rules.length} rule(s): ${JSON.stringify(B)}`);
            let G = Q.behavior === "allow" ? "alwaysAllowRules" : Q.behavior === "deny" ? "alwaysDenyRules" : "alwaysAskRules";
            return {
                ...A,
                [G]: {
                    ...A[G],
                    [Q.destination]: B
                }
            }
        }
        case "addDirectories": {
            k(`Applying permission update: Adding ${Q.directories.length} director${Q.directories.length===1?"y":"ies"} with destination '${Q.destination}': ${JSON.stringify(Q.directories)}`);
            let B = new Map(A.additionalWorkingDirectories);
            for (let G of Q.directories) B.set(G, {
                path: G,
                source: Q.destination
            });
            return {
                ...A,
                additionalWorkingDirectories: B
            }
        }
        case "removeRules": {
            let B = Q.rules.map((X) => s5(X));
            k(`Applying permission update: Removing ${Q.rules.length} ${Q.behavior} rule(s) from source '${Q.destination}': ${JSON.stringify(B)}`);
            let G = Q.behavior === "allow" ? "alwaysAllowRules" : Q.behavior === "deny" ? "alwaysDenyRules" : "alwaysAskRules",
                Z = A[G][Q.destination] || [],
                Y = new Set(B),
                J = Z.filter((X) => !Y.has(X));
            return {
                ...A,
                [G]: {
                    ...A[G],
                    [Q.destination]: J
                }
            }
        }
        case "removeDirectories": {
            k(`Applying permission update: Removing ${Q.directories.length} director${Q.directories.length===1?"y":"ies"}: ${JSON.stringify(Q.directories)}`);
            let B = new Map(A.additionalWorkingDirectories);
            for (let G of Q.directories) B.delete(G);
            return {
                ...A,
                additionalWorkingDirectories: B
            }
        }
        default:
            return A
    }
}

