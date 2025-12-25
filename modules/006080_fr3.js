async function fr3(A, Q, B) {
    let G = XA2(A);
    if (Q.validateResourceURL) return await Q.validateResourceURL(G, B === null || B === void 0 ? void 0 : B.resource);
    if (!B) return;
    if (!IA2({
            requestedResource: G,
            configuredResource: B.resource
        })) throw Error(`Protected resource ${B.resource} does not match expected ${G} (or origin)`);
    return new URL(B.resource)
}

