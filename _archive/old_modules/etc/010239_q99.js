function q99(A) {
    switch (A) {
        case "feedback_survey_bad":
            return 'You responded "Bad" to the feedback survey';
        case "feedback_survey_good":
            return 'You responded "Good" to the feedback survey';
        default:
            return "Unknown reason"
    }
}
