var oE1 = U((My0) => {
    Object.defineProperty(My0, "__esModule", {
        value: !0
    });
    My0.createInvalidObservableTypeError = void 0;

    function DO9(A) {
        return TypeError("You provided " + (A !== null && typeof A === "object" ? "an invalid object" : "'" + A + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
    }
    My0.createInvalidObservableTypeError = DO9
});
