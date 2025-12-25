async function Pr5() {
    let A = jA(),
        Q = t1();
    try {
        return A.readdirSync(Q).map((G) => {
            let Z = TW.join(Q, G.name),
                Y = TW.relative(Q, Z);
            return G.isDirectory() ? Y + TW.sep : Y
        })
    } catch (B) {
        return t(B), []
    }
}
