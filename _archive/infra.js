#!/usr/bin/env node
 // (c) Anthropic PBC. All rights reserved. Use is subject to the Legal Agreements outlined here: https://code.claude.com/docs/en/legal-and-compliance.

// Version: 2.0.76

// Want to see the unminified source? We're hiring!
// https://job-boards.greenhouse.io/anthropic/jobs/4816199008
import {
    createRequire as Ez9
} from "node:module";
var Vz9 = Object.create;
var {
    getPrototypeOf: Hz9,
    defineProperty: CF1,
    getOwnPropertyNames: Dz9
} = Object;
var Fz9 = Object.prototype.hasOwnProperty;
var l = (A, Q, B) => {
    B = A != null ? Vz9(Hz9(A)) : {};
    let G = Q || !A || !A.__esModule ? CF1(B, "default", {
        value: A,
        enumerable: !0
    }) : B;
    for (let Z of Dz9(A))
        if (!Fz9.call(G, Z)) CF1(G, Z, {
            get: () => A[Z],
            enumerable: !0
        });
    return G
};
var U = (A, Q) => () => (Q || A((Q = {
    exports: {}
}).exports, Q), Q.exports);
var M5 = (A, Q) => {
    for (var B in Q) CF1(A, B, {
        get: Q[B],
        enumerable: !0,
        configurable: !0,
        set: (G) => Q[B] = () => G
    })
};
var O = (A, Q) => () => (A && (Q = A(A = 0)), Q);
var LA = Ez9(import.meta.url);
var zz9, cfA;
var $F1 = O(() => {
    zz9 = typeof global == "object" && global && global.Object === Object && global, cfA = zz9
});
var Cz9, $z9, ZK;
var Yj = O(() => {
    $F1();