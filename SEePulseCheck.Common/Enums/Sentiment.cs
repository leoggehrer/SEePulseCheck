//@AiCode
namespace SEePulseCheck.Common.Enums
{
    /// <summary>
    /// Represents the sentiment analysis result from n8n workflow.
    /// </summary>
    public enum Sentiment
    {
        /// <summary>
        /// Sentiment analysis is pending.
        /// </summary>
        Pending = 0,

        /// <summary>
        /// Positive sentiment detected.
        /// </summary>
        Positive = 1,

        /// <summary>
        /// Neutral sentiment detected.
        /// </summary>
        Neutral = 2,

        /// <summary>
        /// Negative sentiment detected.
        /// </summary>
        Negative = 3
    }
}
