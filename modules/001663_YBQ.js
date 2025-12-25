var YBQ = O(() => {
    vZ();
    UmA();
    n0Q();
    BBQ();
    jmA();
    MmA();
    ZBQ();
    kx();
    fx = bzA.validators;
    o1.forEach(["delete", "get", "head", "options"], function(Q) {
        fzA.prototype[Q] = function(B, G) {
            return this.request(Dj(G || {}, {
                method: Q,
                url: B,
                data: (G || {}).data
            }))
        }
    });
    o1.forEach(["post", "put", "patch"], function(Q) {
        function B(G) {
            return function(Y, J, X) {
                return this.request(Dj(X || {}, {
                    method: Q,
                    headers: G ? {
                        "Content-Type": "multipart/form-data"
                    } : {},
                    url: Y,
                    data: J
                }))
            }
        }
        fzA.prototype[Q] = B(), fzA.prototype[Q + "Form"] = B(!0)
    });
    hzA = fzA
});
