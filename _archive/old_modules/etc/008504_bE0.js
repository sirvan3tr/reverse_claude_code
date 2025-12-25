var bE0 = U((_cZ, Wb2) => {
    var i9A = dHA(),
        Fp5 = kE0(),
        Ep5 = jI();
    Wb2.exports = Ib2;

    function Ib2() {}
    Ib2.prototype = {
        addEventListener: function(Q, B, G) {
            if (!B) return;
            if (G === void 0) G = !1;
            if (!this._listeners) this._listeners = Object.create(null);
            if (!this._listeners[Q]) this._listeners[Q] = [];
            var Z = this._listeners[Q];
            for (var Y = 0, J = Z.length; Y < J; Y++) {
                var X = Z[Y];
                if (X.listener === B && X.capture === G) return
            }
            var I = {
                listener: B,
                capture: G
            };
            if (typeof B === "function") I.f = B;
            Z.push(I)
        },
        removeEventListener: function(Q, B, G) {
            if (G === void 0) G = !1;
            if (this._listeners) {
                var Z = this._listeners[Q];
                if (Z)
                    for (var Y = 0, J = Z.length; Y < J; Y++) {
                        var X = Z[Y];
                        if (X.listener === B && X.capture === G) {
                            if (Z.length === 1) this._listeners[Q] = void 0;
                            else Z.splice(Y, 1);
                            return
                        }
                    }
            }
        },
        dispatchEvent: function(Q) {
            return this._dispatchEvent(Q, !1)
        },
        _dispatchEvent: function(Q, B) {
            if (typeof B !== "boolean") B = !1;

            function G(W, K) {
                var {
                    type: V,
                    eventPhase: H
                } = K;
                if (K.currentTarget = W, H !== i9A.CAPTURING_PHASE && W._handlers && W._handlers[V]) {
                    var D = W._handlers[V],
                        F;
                    if (typeof D === "function") F = D.call(K.currentTarget, K);
                    else {
                        var E = D.handleEvent;
                        if (typeof E !== "function") throw TypeError("handleEvent property of event handler object isnot a function.");
                        F = E.call(D, K)
                    }
                    switch (K.type) {
                        case "mouseover":
                            if (F === !0) K.preventDefault();
                            break;
                        case "beforeunload":
                        default:
                            if (F === !1) K.preventDefault();
                            break
                    }
                }
                var z = W._listeners && W._listeners[V];
                if (!z) return;
                z = z.slice();
                for (var $ = 0, L = z.length; $ < L; $++) {
                    if (K._immediatePropagationStopped) return;
                    var N = z[$];
                    if (H === i9A.CAPTURING_PHASE && !N.capture || H === i9A.BUBBLING_PHASE && N.capture) continue;
                    if (N.f) N.f.call(K.currentTarget, K);
                    else {
                        var M = N.listener.handleEvent;
                        if (typeof M !== "function") throw TypeError("handleEvent property of event listener object is not a function.");
                        M.call(N.listener, K)
                    }
                }
            }
            if (!Q._initialized || Q._dispatching) Ep5.InvalidStateError();
            Q.isTrusted = B, Q._dispatching = !0, Q.target = this;
            var Z = [];
            for (var Y = this.parentNode; Y; Y = Y.parentNode) Z.push(Y);
            Q.eventPhase = i9A.CAPTURING_PHASE;
            for (var J = Z.length - 1; J >= 0; J--)
                if (G(Z[J], Q), Q._propagationStopped) break;
            if (!Q._propagationStopped) Q.eventPhase = i9A.AT_TARGET, G(this, Q);
            if (Q.bubbles && !Q._propagationStopped) {
                Q.eventPhase = i9A.BUBBLING_PHASE;
                for (var X = 0, I = Z.length; X < I; X++)
                    if (G(Z[X], Q), Q._propagationStopped) break
            }
            if (Q._dispatching = !1, Q.eventPhase = i9A.AT_TARGET, Q.currentTarget = null, B && !Q.defaultPrevented && Q instanceof Fp5) switch (Q.type) {
                case "mousedown":
                    this._armed = {
                        x: Q.clientX,
                        y: Q.clientY,
                        t: Q.timeStamp
                    };
                    break;
                case "mouseout":
                case "mouseover":
                    this._armed = null;
                    break;
                case "mouseup":
                    if (this._isClick(Q)) this._doClick(Q);
                    this._armed = null;
                    break
            }
            return !Q.defaultPrevented
        },
        _isClick: function(A) {
            return this._armed !== null && A.type === "mouseup" && A.isTrusted && A.button === 0 && A.timeStamp - this._armed.t < 1000 && Math.abs(A.clientX - this._armed.x) < 10 && Math.abs(A.clientY - this._armed.Y) < 10
        },
        _doClick: function(A) {
            if (this._click_in_progress) return;
            this._click_in_progress = !0;
            var Q = this;
            while (Q && !Q._post_click_activation_steps) Q = Q.parentNode;
            if (Q && Q._pre_click_activation_steps) Q._pre_click_activation_steps();
            var B = this.ownerDocument.createEvent("MouseEvent");
            B.initMouseEvent("click", !0, !0, this.ownerDocument.defaultView, 1, A.screenX, A.screenY, A.clientX, A.clientY, A.ctrlKey, A.altKey, A.shiftKey, A.metaKey, A.button, null);
            var G = this._dispatchEvent(B, !0);
            if (Q) {
                if (G) {
                    if (Q._post_click_activation_steps) Q._post_click_activation_steps(B)
                } else if (Q._cancelled_activation_steps) Q._cancelled_activation_steps()
            }
        },
        _setEventHandler: function(Q, B) {
            if (!this._handlers) this._handlers = Object.create(null);
            this._handlers[Q] = B
        },
        _getEventHandler: function(Q) {
            return this._handlers && this._handlers[Q] || null
        }
    }
});
