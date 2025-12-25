function AB7(A, Q, B) {
    let G = "";
    if (Object.keys(B?.enabledPlugins || {}).forEach((Z) => {
            if (Z === A || Z === Q.name || Z.startsWith(`${Q.name}@`)) G = Z
        }), !G) G = A.includes("@") ? A : Q.name;
    return G
}

