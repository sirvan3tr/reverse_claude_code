var xC = O(() => {
    U2 = class U2 extends Error {};
    F9 = class F9 extends U2 {
        constructor(A, Q, B, G) {
            super(`${F9.makeMessage(A,Q,B)}`);
            this.status = A, this.headers = G, this.requestID = G?.get("request-id"), this.error = Q
        }
        static makeMessage(A, Q, B) {
            let G = Q?.message ? typeof Q.message === "string" ? Q.message : JSON.stringify(Q.message) : Q ? JSON.stringify(Q) : B;
            if (A && G) return `${A} ${G}`;
            if (A) return `${A} status code (no body)`;
            if (G) return G;
            return "(no status code or body)"
        }
        static generate(A, Q, B, G) {
            if (!A || !G) return new SC({
                message: B,
                cause: kLA(Q)
            });
            let Z = Q;
            if (A === 400) return new bLA(A, Z, B, G);
            if (A === 401) return new L0A(A, Z, B, G);
            if (A === 403) return new fLA(A, Z, B, G);
            if (A === 404) return new O0A(A, Z, B, G);
            if (A === 409) return new hLA(A, Z, B, G);
            if (A === 422) return new gLA(A, Z, B, G);
            if (A === 429) return new uLA(A, Z, B, G);
            if (A >= 500) return new mLA(A, Z, B, G);
            return new F9(A, Z, B, G)
        }
    };
    LX = class LX extends F9 {
        constructor({
            message: A
        } = {}) {
            super(void 0, void 0, A || "Request was aborted.", void 0)
        }
    };
    SC = class SC extends F9 {
        constructor({
            message: A,
            cause: Q
        }) {
            super(void 0, void 0, A || "Connection error.", void 0);
            if (Q) this.cause = Q
        }
    };
    Ov = class Ov extends SC {
        constructor({
            message: A
        } = {}) {
            super({
                message: A ?? "Request timed out."
            })
        }
    };
    bLA = class bLA extends F9 {};
    L0A = class L0A extends F9 {};
    fLA = class fLA extends F9 {};
    O0A = class O0A extends F9 {};
    hLA = class hLA extends F9 {};
    gLA = class gLA extends F9 {};
    uLA = class uLA extends F9 {};
    mLA = class mLA extends F9 {}
});
