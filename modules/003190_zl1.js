class zl1 {
    options;
    state;
    constructor(A) {
        this.options = A;
        this.state = {
            fullStaticOutput: "",
            previousOutput: ""
        }
    }
    render(A, Q) {
        return this.options.ink2 ? this.render_v2(A, Q) : this.render_v1(A, Q)
    }
    render_v1(A, Q) {
        if (this.options.debug) return this.getRenderOpsDebug_DEPRECATED(Q);
        if (!this.options.isTTY) return [{
            type: "stdout",
            content: Q.staticOutput
        }];
        let B = nIB(A, Q);
        if (B) return this.getRenderOpsForAllOutput_CAUSES_FLICKER(Q, B);
        if (!(Q.staticOutput && Q.staticOutput !== `
`) && Q.output === A.output) return Fl1([], A, Q);
        let Z = [...this.getRenderOpsForClearAndRenderStaticOutput(A, Q), ...this.renderEfficiently(A, Q)];
        return Fl1(Z, A, Q)
    }
    renderPreviousOutput_DEPRECATED(A) {
        if (!this.options.isTTY) return [{
            type: "stdout",
            content: A.output
        }, {
            type: "stdout",
            content: `
`
        }];
        else if (!this.options.debug) return this.getRenderOpsForDone(A);
        return []
    }
    reset() {
        this.state.previousOutput = ""
    }
    renderEfficiently(A, Q) {
        let B = Q.output + `
`;
        if (B === this.state.previousOutput) return [];
        let G = this.state.previousOutput ? qNA(this.state.previousOutput, A.columns) : 0;
        this.state.previousOutput = B;
        let Z = [];
        if (!Q.cursorVisible && A.cursorVisible) Z.push({
            type: "cursorHide"
        });
        else if (Q.cursorVisible && !A.cursorVisible) Z.push({
            type: "cursorShow"
        });
        return Z.push({
            type: "clear",
            count: G
        }), Z.push({
            type: "stdout",
            content: Q.output
        }), Z.push({
            type: "stdout",
            content: `
`
        }), Z
    }
    getRenderOpsDebug_DEPRECATED(A) {
        if (A.staticOutput && A.staticOutput !== `
`) this.state.fullStaticOutput += A.staticOutput;
        return [{
            type: "stdout",
            content: this.state.fullStaticOutput
        }, {
            type: "stdout",
            content: A.output
        }]
    }
    getRenderOpsForAllOutput_CAUSES_FLICKER(A, Q) {
        if (A.staticOutput && A.staticOutput !== `
`) this.state.fullStaticOutput += A.staticOutput;
        this.state.previousOutput = A.output + `
`;
        let G = [];
        return G.push({
            type: "clearTerminal",
            reason: Q
        }), G.push({
            type: "stdout",
            content: this.state.fullStaticOutput
        }), G.push({
            type: "stdout",
            content: A.output
        }), G.push({
            type: "stdout",
            content: `
`
        }), G
    }
    getRenderOpsForClearAndRenderStaticOutput(A, Q) {
        if (!(Q.staticOutput && Q.staticOutput !== `
`)) return [];
        this.state.fullStaticOutput += Q.staticOutput;
        let G = this.state.previousOutput ? qNA(this.state.previousOutput, A.columns) : 0;
        return this.state.previousOutput = "", [{
            type: "clear",
            count: G
        }, {
            type: "stdout",
            content: Q.staticOutput
        }]
    }
    getRenderOpsForDone(A) {
        if (this.state.previousOutput = "", !A.cursorVisible) return [{
            type: "cursorShow"
        }];
        return []
    }
    render_v2(A, Q) {
        if (Q.screen.height === 0 || Q.screen.width === 0) {
            if (A.screen.height > 0) return qYA(Q, "clear", this.options.stylePool);
            return []
        }
        if (Q.viewport.height < A.viewport.height || A.viewport.width !== 0 && Q.viewport.width !== A.viewport.width) return qYA(Q, "resize", this.options.stylePool);
        let B = A.cursor.y >= A.screen.height,
            G = Q.screen.height > A.screen.height,
            Z = A.screen.height > A.viewport.height,
            Y = Q.screen.height < A.viewport.height;
        if (Z && Y && !G) return qYA(Q, "offscreen", this.options.stylePool);
        if (A.screen.height >= A.viewport.height && A.screen.height > 0 && B && !G) {
            let F = A.screen.height - A.viewport.height + 1;
            if ([...Vl1(A.screen, Q.screen)].some(([z]) => z.y < F)) return qYA(Q, "offscreen", this.options.stylePool)
        }
        let J = new Cl1(A.cursor, Q.viewport.width),
            X = Math.max(Q.screen.height, 1) - Math.max(A.screen.height, 1),
            I = X < 0,
            W = X > 0;
        if (I) {
            let D = A.screen.height - Q.screen.height;
            if (D > A.viewport.height) return qYA(Q, "offscreen", this.options.stylePool);
            J.txn((F) => [
                [{
                    type: "clear",
                    count: D
                }, {
                    type: "cursorMove",
                    x: 0,
                    y: -1
                }], {
                    dx: -F.x,
                    dy: -D
                }
            ])
        }
        let K = W ? Math.max(0, A.screen.height - A.viewport.height) : Math.max(A.screen.height, Q.screen.height) - Q.viewport.height,
            V = [],
            H = void 0;
        for (let [D, F, E] of Vl1(A.screen, Q.screen)) {
            if (W && D.y >= A.screen.height) continue;
            if (E && (E.width === 2 || E.width === 3)) continue;
            if (F && (F.width === 2 || F.width === 3) && !E) continue;
            if (E && Kl1(Q.screen, E) && !F) continue;
            if (D.y < K) return qYA(Q, "offscreen", this.options.stylePool);
            if (El1(J, D), E) {
                let z = E.hyperlink;
                H = aIB(J.diff, H, z);
                let $ = this.options.stylePool.get(E.styleId),
                    L = Wv(V, $);
                rIB(J, E, L), V = $
            } else if (F) {
                if (V.length > 0) {
                    let z = Wv(V, []);
                    if (z.length > 0) J.diff.push({
                        type: "style",
                        codes: z
                    });
                    V = []
                }
                J.txn(() => [
                    [{
                        type: "stdout",
                        content: " "
                    }], {
                        dx: 1,
                        dy: 0
                    }
                ])
            }
        }
        if (V.length > 0) {
            let D = Wv(V, []);
            if (D.length > 0) J.diff.push({
                type: "style",
                codes: D
            });
            V = []
        }
        if (H !== void 0) J.diff.push({
            type: "hyperlink",
            uri: ""
        }), H = void 0;
        if (W) oIB(J, Q, A.screen.height, Q.screen.height, this.options.stylePool);
        if (Q.cursor.y >= Q.screen.height) J.txn((D) => {
            let F = Q.cursor.y - D.y;
            if (F > 0) {
                let z = [{
                    type: "carriageReturn"
                }];
                for (let $ = 0; $ < F; $++) z.push({
                    type: "stdout",
                    content: `
`
                });
                return [z, {
                    dx: -D.x,
                    dy: F
                }]
            }
            let E = Q.cursor.y - D.y;
            if (E !== 0 || D.x !== Q.cursor.x) return [
                [{
                    type: "carriageReturn"
                }, {
                    type: "cursorMove",
                    x: Q.cursor.x,
                    y: E
                }], {
                    dx: Q.cursor.x - D.x,
                    dy: E
                }
            ];
            return [
                [], {
                    dx: 0,
                    dy: 0
                }
            ]
        });
        else El1(J, Q.cursor);
        return Fl1(J.diff, A, Q)
    }
}

