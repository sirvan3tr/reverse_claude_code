var dHA = U((qcZ, Qb2) => {
    Qb2.exports = l9A;
    l9A.CAPTURING_PHASE = 1;
    l9A.AT_TARGET = 2;
    l9A.BUBBLING_PHASE = 3;

    function l9A(A, Q) {
        if (this.type = "", this.target = null, this.currentTarget = null, this.eventPhase = l9A.AT_TARGET, this.bubbles = !1, this.cancelable = !1, this.isTrusted = !1, this.defaultPrevented = !1, this.timeStamp = Date.now(), this._propagationStopped = !1, this._immediatePropagationStopped = !1, this._initialized = !0, this._dispatching = !1, A) this.type = A;
        if (Q)
            for (var B in Q) this[B] = Q[B]
    }
    l9A.prototype = Object.create(Object.prototype, {
        constructor: {
            value: l9A
        },
        stopPropagation: {
            value: function() {
                this._propagationStopped = !0
            }
        },
        stopImmediatePropagation: {
            value: function() {
                this._propagationStopped = !0, this._immediatePropagationStopped = !0
            }
        },
        preventDefault: {
            value: function() {
                if (this.cancelable) this.defaultPrevented = !0
            }
        },
        initEvent: {
            value: function(Q, B, G) {
                if (this._initialized = !0, this._dispatching) return;
                this._propagationStopped = !1, this._immediatePropagationStopped = !1, this.defaultPrevented = !1, this.isTrusted = !1, this.target = null, this.type = Q, this.bubbles = B, this.cancelable = G
            }
        }
    })
});
