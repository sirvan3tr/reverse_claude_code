function KIA(A) {
    if (WIA(A) === !1) return !1;
    let Q = A.constructor;
    if (Q === void 0) return !0;
    let B = Q.prototype;
    if (WIA(B) === !1) return !1;
    if (Object.prototype.hasOwnProperty.call(B, "isPrototypeOf") === !1) return !1;
    return !0
}

