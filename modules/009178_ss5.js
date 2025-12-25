function ss5() {
    let A = new _i;
    A.setMaxListeners(100);
    let Q = null,
        B = !0;
    return {
        subscribe(G) {
            if (A.on("blink", G), A.listenerCount("blink") === 1) Q = setInterval(() => {
                B = !B, A.emit("blink")
            }, 600);
            return B
        },
        unsubscribe(G) {
            if (A.off("blink", G), A.listenerCount("blink") === 0 && Q) clearInterval(Q), Q = null
        },
        getCurrentState() {
            return B
        }
    }
}

