async function zU3(A, Q, B) {
    async function G() {
        if (Date.now() < B) try {
            return await A()
        } catch (Y) {
            return null
        } else {
            let Y = await A();
            if (Y === null) throw Error("Failed to refresh access token.");
            return Y
        }
    }
    let Z = await G();
    while (Z === null) await ze1(Q), Z = await G();
    return Z
}

