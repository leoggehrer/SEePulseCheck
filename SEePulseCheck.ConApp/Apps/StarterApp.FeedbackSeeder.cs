//@AiCode
#if DEBUG && DEVELOP_ON && DBOPERATION_ON

using System.Linq;
using SEePulseCheck.Common.Enums;

namespace SEePulseCheck.ConApp.Apps
{
    partial class StarterApp
    {
        partial void AfterInitDatabase()
        {
            PrintLine("Seeding feedback data...");
            Task.Run(async () =>
            {
                try
                {
                    var context = CreateContext();
                    
                    // Create sample feedback data
                    var feedbacks = new[]
                    {
                        new Logic.Entities.App.Feedback
                        {
                            Author = "John Müller",
                            Category = FeedbackCategory.Product,
                            Text = "Das Produkt ist wirklich ausgezeichnet! Die Qualität übertrifft meine Erwartungen völlig. Ich bin sehr begeistert und werde es definitiv weiterempfehlen.",
                            Rating = 5,
                            Timestamp = DateTime.UtcNow.AddDays(-5),
                            Status = FeedbackStatus.Pending,
                            Sentiment = Sentiment.Pending,
                            Priority = 8
                        },
                        new Logic.Entities.App.Feedback
                        {
                            Author = "Maria Schmidt",
                            Category = FeedbackCategory.Service,
                            Text = "Der Kundenservice war etwas langsam, aber hilfsbereit. Ich musste lange warten und bin etwas frustriert darüber.",
                            Rating = 3,
                            Timestamp = DateTime.UtcNow.AddDays(-4),
                            Status = FeedbackStatus.Pending,
                            Sentiment = Sentiment.Pending,
                            Priority = 5
                        },
                        new Logic.Entities.App.Feedback
                        {
                            Author = "Peter Weber",
                            Category = FeedbackCategory.Support,
                            Text = "Das Support-Team hat mir schnell geholfen und alle meine Probleme gelöst. Super Service! Top Unterstützung!",
                            Rating = 5,
                            Timestamp = DateTime.UtcNow.AddDays(-3),
                            Status = FeedbackStatus.Pending,
                            Sentiment = Sentiment.Pending,
                            Priority = 7
                        },
                        new Logic.Entities.App.Feedback
                        {
                            Author = "Anna Fischer",
                            Category = FeedbackCategory.General,
                            Text = "Alles ist gut, aber es könnte noch ein paar Verbesserungen geben. Insgesamt bin ich zufrieden.",
                            Rating = 4,
                            Timestamp = DateTime.UtcNow.AddDays(-2),
                            Status = FeedbackStatus.Pending,
                            Sentiment = Sentiment.Pending,
                            Priority = 5
                        },
                        new Logic.Entities.App.Feedback
                        {
                            Author = "Thomas Bauer",
                            Category = FeedbackCategory.Product,
                            Text = "Leider gibt es einige Fehler in der Anwendung. Das Produkt ist fehlerhaft und funktioniert nicht wie erwartet. Ich bin enttäuscht.",
                            Rating = 2,
                            Timestamp = DateTime.UtcNow.AddDays(-1),
                            Status = FeedbackStatus.Pending,
                            Sentiment = Sentiment.Pending,
                            Priority = 9
                        },
                        new Logic.Entities.App.Feedback
                        {
                            Author = "Laura Hoffmann",
                            Category = FeedbackCategory.Service,
                            Text = "Die Bestellung war schnell verarbeitet und die Lieferung kam pünktlich an. Sehr prima Service!",
                            Rating = 5,
                            Timestamp = DateTime.UtcNow,
                            Status = FeedbackStatus.Pending,
                            Sentiment = Sentiment.Pending,
                            Priority = 6
                        }
                    };

                    // Add feedback to context
                    int addedCount = 0;
                    foreach (var feedback in feedbacks)
                    {
                        try
                        {
                            await context.FeedbackSet.AddAsync(feedback);
                            addedCount++;
                        }
                        catch (Exception ex)
                        {
                            PrintLine($"Note: Could not add feedback from {feedback.Author}: {ex.Message}");
                        }
                    }

                    // Save all changes
                    if (addedCount > 0)
                    {
                        await context.SaveChangesAsync();
                        PrintLine($"✓ Successfully seeded {addedCount} feedback records.");
                    }
                    else
                    {
                        PrintLine("No new feedback records were added (they may already exist).");
                    }
                }
                catch (Exception ex)
                {
                    var saveColor = ForegroundColor;
                    PrintLine("");
                    ForegroundColor = ConsoleColor.Red;
                    PrintLine($"Error during feedback seeding: {ex.Message}");
                    if (ex.InnerException != null)
                    {
                        PrintLine($"Inner exception: {ex.InnerException.Message}");
                    }
                    ForegroundColor = saveColor;
                }
            }).Wait();
        }
    }
}
#endif
