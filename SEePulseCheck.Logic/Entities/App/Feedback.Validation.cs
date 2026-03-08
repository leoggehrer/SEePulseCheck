//@AiCode
namespace SEePulseCheck.Logic.Entities.App
{
    using Microsoft.EntityFrameworkCore;
    using SEePulseCheck.Logic.Modules.Exceptions;

    partial class Feedback : SEePulseCheck.Logic.Contracts.IValidatableEntity
    {
        public void Validate(SEePulseCheck.Logic.Contracts.IContext context, EntityState entityState)
        {
            bool handled = false;
            BeforeExecuteValidation(ref handled, context, entityState);

            if (!handled)
            {
                // Validate Author
                if (string.IsNullOrWhiteSpace(Author))
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Author)} field is required and cannot be empty.");
                }

                // Validate Text
                if (string.IsNullOrWhiteSpace(Text))
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Text)} field is required and cannot be empty.");
                }

                if (!IsTextValid(Text))
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Text)} must be at least 10 characters long.");
                }

                // Validate Rating
                if (!IsRatingValid(Rating))
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Rating)} '{Rating}' must be between 1 and 5.");
                }

                // Validate SentimentScore if provided
                if (SentimentScore.HasValue && !IsSentimentScoreValid(SentimentScore.Value))
                {
                    throw new BusinessRuleException(
                        $"The {nameof(SentimentScore)} '{SentimentScore}' must be between -1.0 and 1.0.");
                }

                // Validate Priority if provided
                if (Priority.HasValue && !IsPriorityValid(Priority.Value))
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Priority)} '{Priority}' must be between 1 and 10.");
                }

                // Validate Response length
                if (!string.IsNullOrEmpty(Response) && Response.Length > 1000)
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Response)} cannot exceed 1000 characters.");
                }

                // Validate Keywords length
                if (!string.IsNullOrEmpty(Keywords) && Keywords.Length > 500)
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Keywords)} cannot exceed 500 characters.");
                }

                // Validate Summary length
                if (!string.IsNullOrEmpty(Summary) && Summary.Length > 1000)
                {
                    throw new BusinessRuleException(
                        $"The {nameof(Summary)} cannot exceed 1000 characters.");
                }
            }
        }

        #region methods
        /// <summary>
        /// Validates if the text is valid (minimum 10 characters).
        /// </summary>
        /// <param name="value">The text to validate.</param>
        /// <returns>True if valid, otherwise false.</returns>
        public static bool IsTextValid(string value)
        {
            return !string.IsNullOrWhiteSpace(value) && value.Trim().Length >= 10;
        }

        /// <summary>
        /// Validates if the rating is within the valid range (1-5).
        /// </summary>
        /// <param name="value">The rating to validate.</param>
        /// <returns>True if valid, otherwise false.</returns>
        public static bool IsRatingValid(int value)
        {
            return value >= 1 && value <= 5;
        }

        /// <summary>
        /// Validates if the sentiment score is within the valid range (-1.0 to 1.0).
        /// </summary>
        /// <param name="value">The sentiment score to validate.</param>
        /// <returns>True if valid, otherwise false.</returns>
        public static bool IsSentimentScoreValid(double value)
        {
            return value >= -1.0 && value <= 1.0;
        }

        /// <summary>
        /// Validates if the priority is within the valid range (1-10).
        /// </summary>
        /// <param name="value">The priority to validate.</param>
        /// <returns>True if valid, otherwise false.</returns>
        public static bool IsPriorityValid(int value)
        {
            return value >= 1 && value <= 10;
        }
        #endregion methods

        #region partial methods
        partial void BeforeExecuteValidation(ref bool handled, SEePulseCheck.Logic.Contracts.IContext context, EntityState entityState);
        #endregion partial methods
    }
}
