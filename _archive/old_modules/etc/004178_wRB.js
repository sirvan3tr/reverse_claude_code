var wRB = U((qNG, URB) => {
    var xv = (A) => A !== null && typeof A === "object" && typeof A.pipe === "function";
    xv.writable = (A) => xv(A) && A.writable !== !1 && typeof A._write === "function" && typeof A._writableState === "object";
    xv.readable = (A) => xv(A) && A.readable !== !1 && typeof A._read === "function" && typeof A._readableState === "object";
    xv.duplex = (A) => xv.writable(A) && xv.readable(A);
    xv.transform = (A) => xv.duplex(A) && typeof A._transform === "function";
    URB.exports = xv
});
