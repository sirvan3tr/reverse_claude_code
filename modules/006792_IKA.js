var IKA = U((q32) => {
    Object.defineProperty(q32, "__esModule", {
        value: !0
    });
    q32.Emitter = q32.Event = void 0;
    var V35 = Do(),
        U32;
    (function(A) {
        let Q = {
            dispose() {}
        };
        A.None = function() {
            return Q
        }
    })(U32 || (q32.Event = U32 = {}));
    class w32 {
        add(A, Q = null, B) {
            if (!this._callbacks) this._callbacks = [], this._contexts = [];
            if (this._callbacks.push(A), this._contexts.push(Q), Array.isArray(B)) B.push({
                dispose: () => this.remove(A, Q)
            })
        }
        remove(A, Q = null) {
            if (!this._callbacks) return;
            let B = !1;
            for (let G = 0, Z = this._callbacks.length; G < Z; G++)
                if (this._callbacks[G] === A)
                    if (this._contexts[G] === Q) {
                        this._callbacks.splice(G, 1), this._contexts.splice(G, 1);
                        return
                    } else B = !0;
            if (B) throw Error("When adding a listener with a context, you should remove it with the same context")
        }
        invoke(...A) {
            if (!this._callbacks) return [];
            let Q = [],
                B = this._callbacks.slice(0),
                G = this._contexts.slice(0);
            for (let Z = 0, Y = B.length; Z < Y; Z++) try {
                Q.push(B[Z].apply(G[Z], A))
            } catch (J) {
                (0, V35.default)().console.error(J)
            }
            return Q
        }
        isEmpty() {
            return !this._callbacks || this._callbacks.length === 0
        }
        dispose() {
            this._callbacks = void 0, this._contexts = void 0
        }
    }
    class a51 {
        constructor(A) {
            this._options = A
        }
        get event() {
            if (!this._event) this._event = (A, Q, B) => {
                if (!this._callbacks) this._callbacks = new w32;
                if (this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty()) this._options.onFirstListenerAdd(this);
                this._callbacks.add(A, Q);
                let G = {
                    dispose: () => {
                        if (!this._callbacks) return;
                        if (this._callbacks.remove(A, Q), G.dispose = a51._noop, this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty()) this._options.onLastListenerRemove(this)
                    }
                };
                if (Array.isArray(B)) B.push(G);
                return G
            };
            return this._event
        }
        fire(A) {
            if (this._callbacks) this._callbacks.invoke.call(this._callbacks, A)
        }
        dispose() {
            if (this._callbacks) this._callbacks.dispose(), this._callbacks = void 0
        }
    }
    q32.Emitter = a51;
    a51._noop = function() {}
});
