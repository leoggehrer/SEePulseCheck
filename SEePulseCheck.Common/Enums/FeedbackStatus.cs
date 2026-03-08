//@AiCode
namespace SEePulseCheck.Common.Enums
{
    /// <summary>
    /// Represents the processing status of a feedback.
    /// </summary>
    public enum FeedbackStatus
    {
        /// <summary>
        /// Feedback is pending review.
        /// </summary>
        Pending = 1,

        /// <summary>
        /// Feedback has been reviewed.
        /// </summary>
        Reviewed = 2,

        /// <summary>
        /// Feedback has been approved.
        /// </summary>
        Approved = 3,

        /// <summary>
        /// Feedback has been rejected.
        /// </summary>
        Rejected = 4
    }
}
