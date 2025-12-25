function cU1() {
    let {
        caseless: A
    } = TAQ(this) && this || {}, Q = {}, B = (G, Z) => {
        let Y = A && jAQ(Q, Z) || Z;
        if (YmA(Q[Y]) && YmA(G)) Q[Y] = cU1(Q[Y], G);
        else if (YmA(G)) Q[Y] = cU1({}, G);
        else if (u3A(G)) Q[Y] = G.slice();
        else Q[Y] = G
    };
    for (let G = 0, Z = arguments.length; G < Z; G++) arguments[G] && wzA(arguments[G], B);
    return Q
}

