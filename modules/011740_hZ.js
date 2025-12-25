function hZ(A) {
    let Q = RM0();
    try {
        zK9(lD(), RL, (B) => {
            let G = B.projects?.[Q] ?? EfA,
                Z = A(G);
            if (Z === G) return B;
            return {
                ...B,
                projects: {
                    ...B.projects,
                    [Q]: Z
                }
            }
        })
    } catch (B) {
        k(`Failed to save config with lock: ${B}`, {
            level: "error"
        });
        let G = ds(lD(), RL),
            Z = G.projects?.[Q] ?? EfA,
            Y = A(Z);
        if (Y === Z) return;
        EK9(lD(), {
            ...G,
            projects: {
                ...G.projects,
                [Q]: Y
            }
        }, RL)
    }
}

