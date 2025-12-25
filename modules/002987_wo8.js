var wo8 = (A) => {
    let Q = new Set;
    do
        for (let B of Reflect.ownKeys(A)) Q.add([A, B]); while ((A = Reflect.getPrototypeOf(A)) && A !== Object.prototype);
    return Q
};
