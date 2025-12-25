var SO = U((q2Q) => {
    Object.defineProperty(q2Q, "__esModule", {
        value: !0
    });
    var $2Q = Object.prototype.toString;

    function i24(A) {
        switch ($2Q.call(A)) {
            case "[object Error]":
            case "[object Exception]":
            case "[object DOMException]":
                return !0;
            default:
                return tmA(A, Error)
        }
    }

    function V5A(A, Q) {
        return $2Q.call(A) === `[object ${Q}]`
    }

    function n24(A) {
        return V5A(A, "ErrorEvent")
    }

    function a24(A) {
        return V5A(A, "DOMError")
    }

    function o24(A) {
        return V5A(A, "DOMException")
    }

    function r24(A) {
        return V5A(A, "String")
    }

    function U2Q(A) {
        return typeof A === "object" && A !== null && "__sentry_template_string__" in A && "__sentry_template_values__" in A
    }

    function s24(A) {
        return A === null || U2Q(A) || typeof A !== "object" && typeof A !== "function"
    }

    function w2Q(A) {
        return V5A(A, "Object")
    }

    function t24(A) {
        return typeof Event < "u" && tmA(A, Event)
    }

    function e24(A) {
        return typeof Element < "u" && tmA(A, Element)
    }

    function A94(A) {
        return V5A(A, "RegExp")
    }

    function Q94(A) {
        return Boolean(A && A.then && typeof A.then === "function")
    }

    function B94(A) {
        return w2Q(A) && "nativeEvent" in A && "preventDefault" in A && "stopPropagation" in A
    }

    function G94(A) {
        return typeof A === "number" && A !== A
    }

    function tmA(A, Q) {
        try {
            return A instanceof Q
        } catch (B) {
            return !1
        }
    }

    function Z94(A) {
        return !!(typeof A === "object" && A !== null && (A.__isVue || A._isVue))
    }
    q2Q.isDOMError = a24;
    q2Q.isDOMException = o24;
    q2Q.isElement = e24;
    q2Q.isError = i24;
    q2Q.isErrorEvent = n24;
    q2Q.isEvent = t24;
    q2Q.isInstanceOf = tmA;
    q2Q.isNaN = G94;
    q2Q.isParameterizedString = U2Q;
    q2Q.isPlainObject = w2Q;
    q2Q.isPrimitive = s24;
    q2Q.isRegExp = A94;
    q2Q.isString = r24;
    q2Q.isSyntheticEvent = B94;
    q2Q.isThenable = Q94;
    q2Q.isVueViewModel = Z94
});
