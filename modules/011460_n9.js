var n9, ed, XfA, IfA = 0,
    YfA = null,
    YD1, nZ7, JfA = null,
    GW9, QW9, oO0 = class A {
        static __wrap(Q) {
            Q = Q >>> 0;
            let B = Object.create(A.prototype);
            return B.__wbg_ptr = Q, QW9.register(B, B.__wbg_ptr, B), B
        }
        __destroy_into_raw() {
            let Q = this.__wbg_ptr;
            return this.__wbg_ptr = 0, QW9.unregister(this), Q
        }
        free() {
            let Q = this.__destroy_into_raw();
            n9.__wbg_bbox_free(Q)
        }
        get x() {
            return n9.__wbg_get_bbox_x(this.__wbg_ptr)
        }
        set x(Q) {
            n9.__wbg_set_bbox_x(this.__wbg_ptr, Q)
        }
        get y() {
            return n9.__wbg_get_bbox_y(this.__wbg_ptr)
        }
        set y(Q) {
            n9.__wbg_set_bbox_y(this.__wbg_ptr, Q)
        }
        get width() {
            return n9.__wbg_get_bbox_width(this.__wbg_ptr)
        }
        set width(Q) {
            n9.__wbg_set_bbox_width(this.__wbg_ptr, Q)
        }
        get height() {
            return n9.__wbg_get_bbox_height(this.__wbg_ptr)
        }
        set height(Q) {
            n9.__wbg_set_bbox_height(this.__wbg_ptr, Q)
        }
    },
    BW9, rZ7 = class A {
        static __wrap(Q) {
            Q = Q >>> 0;
            let B = Object.create(A.prototype);
            return B.__wbg_ptr = Q, BW9.register(B, B.__wbg_ptr, B), B
        }
        __destroy_into_raw() {
            let Q = this.__wbg_ptr;
            return this.__wbg_ptr = 0, BW9.unregister(this), Q
        }
        free() {
            let Q = this.__destroy_into_raw();
            n9.__wbg_renderedimage_free(Q)
        }
        get width() {
            return n9.renderedimage_width(this.__wbg_ptr) >>> 0
        }
        get height() {
            return n9.renderedimage_height(this.__wbg_ptr) >>> 0
        }
        asPng() {
            try {
                let Z = n9.__wbindgen_add_to_stack_pointer(-16);
                n9.renderedimage_asPng(Z, this.__wbg_ptr);
                var Q = _D()[Z / 4 + 0],
                    B = _D()[Z / 4 + 1],
                    G = _D()[Z / 4 + 2];
                if (G) throw Ap(B);
                return Ap(Q)
            } finally {
                n9.__wbindgen_add_to_stack_pointer(16)
            }
        }
        get pixels() {
            let Q = n9.renderedimage_pixels(this.__wbg_ptr);
            return Ap(Q)
        }
    },
    sZ7, tZ7 = class {
        __destroy_into_raw() {
            let A = this.__wbg_ptr;
            return this.__wbg_ptr = 0, sZ7.unregister(this), A
        }
        free() {
            let A = this.__destroy_into_raw();
            n9.__wbg_resvg_free(A)
        }
        constructor(A, Q, B) {
            try {
                let I = n9.__wbindgen_add_to_stack_pointer(-16);
                var G = sO0(Q) ? 0 : rO0(Q, n9.__wbindgen_malloc, n9.__wbindgen_realloc),
                    Z = IfA;
                n9.resvg_new(I, Cq(A), G, Z, sO0(B) ? 0 : Cq(B));
                var Y = _D()[I / 4 + 0],
                    J = _D()[I / 4 + 1],
                    X = _D()[I / 4 + 2];
                if (X) throw Ap(J);
                return this.__wbg_ptr = Y >>> 0, this
            } finally {
                n9.__wbindgen_add_to_stack_pointer(16)
            }
        }
        get width() {
            return n9.resvg_width(this.__wbg_ptr)
        }
        get height() {
            return n9.resvg_height(this.__wbg_ptr)
        }
        render() {
            try {
                let G = n9.__wbindgen_add_to_stack_pointer(-16);
                n9.resvg_render(G, this.__wbg_ptr);
                var A = _D()[G / 4 + 0],
                    Q = _D()[G / 4 + 1],
                    B = _D()[G / 4 + 2];
                if (B) throw Ap(Q);
                return rZ7.__wrap(A)
            } finally {
                n9.__wbindgen_add_to_stack_pointer(16)
            }
        }
        toString() {
            let A, Q;
            try {
                let Z = n9.__wbindgen_add_to_stack_pointer(-16);
                n9.resvg_toString(Z, this.__wbg_ptr);
                var B = _D()[Z / 4 + 0],
                    G = _D()[Z / 4 + 1];
                return A = B, Q = G, JD1(B, G)
            } finally {
                n9.__wbindgen_add_to_stack_pointer(16), n9.__wbindgen_free(A, Q, 1)
            }
        }
        innerBBox() {
            let A = n9.resvg_innerBBox(this.__wbg_ptr);
            return A === 0 ? void 0 : oO0.__wrap(A)
        }
        getBBox() {
            let A = n9.resvg_getBBox(this.__wbg_ptr);
            return A === 0 ? void 0 : oO0.__wrap(A)
        }
        cropByBBox(A) {
            aZ7(A, oO0), n9.resvg_cropByBBox(this.__wbg_ptr, A.__wbg_ptr)
        }
        imagesToResolve() {
            try {
                let G = n9.__wbindgen_add_to_stack_pointer(-16);
                n9.resvg_imagesToResolve(G, this.__wbg_ptr);
                var A = _D()[G / 4 + 0],
                    Q = _D()[G / 4 + 1],
                    B = _D()[G / 4 + 2];
                if (B) throw Ap(Q);
                return Ap(A)
            } finally {
                n9.__wbindgen_add_to_stack_pointer(16)
            }
        }
        resolveImage(A, Q) {
            try {
                let Z = n9.__wbindgen_add_to_stack_pointer(-16),
                    Y = rO0(A, n9.__wbindgen_malloc, n9.__wbindgen_realloc),
                    J = IfA;
                n9.resvg_resolveImage(Z, this.__wbg_ptr, Y, J, Cq(Q));
                var B = _D()[Z / 4 + 0],
                    G = _D()[Z / 4 + 1];
                if (G) throw Ap(B)
            } finally {
                n9.__wbindgen_add_to_stack_pointer(16)
            }
        }
    },
    GY7, tO0 = !1,
    eO0 = async (A) => {
        if (tO0) throw Error("Already initialized. The `initWasm()` function can be used only once.");
        await GY7(await A), tO0 = !0
    }, YW9;
