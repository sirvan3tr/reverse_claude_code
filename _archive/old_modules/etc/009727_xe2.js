function xe2(A, Q, B, G = "session") {
    let Z = Vq.useRef("unknown");
    Z.current = Pr(A)?.message?.id || "unknown";
    let [Y, J] = LQ(), X = jrA("tengu_feedback_survey_config", L07), I = Vq.useRef(Date.now()), W = Vq.useRef(B), K = Vq.useRef(B);
    K.current = B;
    let V = Vq.useCallback((M, R) => {
            J((j) => ({
                ...j,
                feedbackSurvey: {
                    timeLastShown: M,
                    submitCountAtLastAppearance: R
                }
            }))
        }, [J]),
        H = Vq.useCallback((M) => {
            V(Date.now(), K.current), n("tengu_feedback_survey_event", {
                event_type: "appeared",
                appearance_id: M,
                last_assistant_message_id: Z.current,
                survey_type: G
            })
        }, [V, G]),
        D = Vq.useCallback((M, R) => {
            V(Date.now(), K.current), n("tengu_feedback_survey_event", {
                event_type: "responded",
                appearance_id: M,
                response: R,
                last_assistant_message_id: Z.current,
                survey_type: G
            })
        }, [V, G]),
        {
            state: F,
            open: E,
            handleSelect: z
        } = ZV1({
            hideThanksAfterMs: X.hideThanksAfterMs,
            onOpen: H,
            onSelect: D
        }),
        $ = p3(),
        L = Vq.useMemo(() => {
            if (X.onForModels.length === 0) return !1;
            if (X.onForModels.includes("*")) return !0;
            return X.onForModels.includes($)
        }, [X.onForModels, $]),
        N = Vq.useMemo(() => {
            if (F !== "closed") return !1;
            if (Q) return !1;
            if (process.env.CLAUDE_FORCE_DISPLAY_SURVEY && !Y.feedbackSurvey.timeLastShown) return !0;
            if (!L) return !1;
            if (F0(process.env.CLAUDE_CODE_DISABLE_FEEDBACK_SURVEY)) return !1;
            if (YW()) return !1;
            if (Y.feedbackSurvey.timeLastShown) {
                if (Y.feedbackSurvey.submitCountAtLastAppearance !== null && B < Y.feedbackSurvey.submitCountAtLastAppearance + X.minUserTurnsBetweenFeedback) return !1
            } else {
                if (Date.now() - I.current < X.minTimeBeforeFeedbackMs) return !1;
                if (B < W.current + X.minUserTurnsBeforeFeedback) return !1
            }
            if (Math.random() > X.probability) return !1;
            let M = b1().feedbackSurveyState;
            if (M?.lastShownTime) {
                if (Date.now() - M.lastShownTime < X.minTimeBetweenGlobalFeedbackMs) return !1
            }
            return !0
        }, [F, Q, L, Y.feedbackSurvey.timeLastShown, Y.feedbackSurvey.submitCountAtLastAppearance, B, X.minTimeBetweenGlobalFeedbackMs, X.minUserTurnsBetweenFeedback, X.minTimeBeforeFeedbackMs, X.minUserTurnsBeforeFeedback, X.probability]);
    return Vq.useEffect(() => {
        if (N) E()
    }, [N, E]), {
        state: F,
        handleSelect: z
    }
}
