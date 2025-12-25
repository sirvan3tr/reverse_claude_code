var Zd0 = O(() => {
    Qd0();
    tgA = new WeakMap;
    Bd0.callCount = (A) => {
        if (!tgA.has(A)) throw Error(`The given function \`${A.name}\` is not wrapped by the \`onetime\` package`);
        return tgA.get(A)
    };
    Gd0 = Bd0
});
