//@CustomCode
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FeedbackService } from '@app/services/http/entities/app/feedback-service';
import { IFeedback } from '@app-models/entities/app/i-feedback';
import { Sentiment } from '@app-enums/sentiment';
import { FeedbackCategory } from '@app-enums/feedback-category';
import { FeedbackStatus } from '@app-enums/feedback-status';
import { IdDefault } from '@app-models/i-key-model';

interface FeedbackStats {
  total: number;
  positive: number;
  neutral: number;
  negative: number;
  pending: number;
}

@Component({
  standalone: true,
  selector: 'app-feedback-analyzer',
  imports: [CommonModule, FormsModule, RouterModule, TranslateModule],
  templateUrl: './feedback-analyzer.component.html',
  styleUrl: './feedback-analyzer.component.css'
})
export class FeedbackAnalyzerComponent implements OnInit {
  private feedbackService = inject(FeedbackService);

  feedbacks: IFeedback[] = [];
  filteredFeedbacks: IFeedback[] = [];
  currentFilter: string = 'all';
  
  // Form model
  newFeedback: Partial<IFeedback> = {
    author: '',
    category: FeedbackCategory.General,
    rating: 0,
    text: '',
    status: FeedbackStatus.Pending,
    sentiment: Sentiment.Pending
  };
  
  currentRating: number = 0;
  isSubmitting: boolean = false;

  // Stats
  stats: FeedbackStats = {
    total: 0,
    positive: 0,
    neutral: 0,
    negative: 0,
    pending: 0
  };

  // Enums for template
  FeedbackCategory = FeedbackCategory;
  Sentiment = Sentiment;
  FeedbackStatus = FeedbackStatus;

  ngOnInit(): void {
    this.loadFeedbacks();
  }

  loadFeedbacks(): void {
    this.feedbackService.getAll().subscribe({
      next: (data) => {
        this.feedbacks = data.sort((a, b) => 
          new Date(b.createdOn).getTime() - new Date(a.createdOn).getTime()
        );
        this.updateStats();
        this.applyFilter();
      },
      error: (error) => console.error('Error loading feedbacks:', error)
    });
  }

  updateStats(): void {
    this.stats.total = this.feedbacks.length;
    this.stats.positive = this.feedbacks.filter(f => f.sentiment === Sentiment.Positive).length;
    this.stats.neutral = this.feedbacks.filter(f => f.sentiment === Sentiment.Neutral).length;
    this.stats.negative = this.feedbacks.filter(f => f.sentiment === Sentiment.Negative).length;
    this.stats.pending = this.feedbacks.filter(f => f.sentiment === Sentiment.Pending).length;
  }

  setRating(rating: number): void {
    this.currentRating = rating;
    this.newFeedback.rating = rating;
  }

  isStarActive(star: number): boolean {
    return star <= this.currentRating;
  }

  setFilter(filter: string): void {
    this.currentFilter = filter;
    this.applyFilter();
  }

  applyFilter(): void {
    if (this.currentFilter === 'all') {
      this.filteredFeedbacks = [...this.feedbacks];
    } else {
      const sentimentMap: { [key: string]: Sentiment } = {
        'positive': Sentiment.Positive,
        'neutral': Sentiment.Neutral,
        'negative': Sentiment.Negative,
        'pending': Sentiment.Pending
      };
      const sentiment = sentimentMap[this.currentFilter];
      this.filteredFeedbacks = this.feedbacks.filter(f => f.sentiment === sentiment);
    }
  }

  getSentimentClass(sentiment: Sentiment): string {
    switch (sentiment) {
      case Sentiment.Positive: return 'positive';
      case Sentiment.Neutral: return 'neutral';
      case Sentiment.Negative: return 'negative';
      default: return 'pending';
    }
  }

  getSentimentLabel(sentiment: Sentiment): string {
    switch (sentiment) {
      case Sentiment.Positive: return 'FEEDBACK_SENTIMENT.POSITIVE';
      case Sentiment.Neutral:  return 'FEEDBACK_SENTIMENT.NEUTRAL';
      case Sentiment.Negative: return 'FEEDBACK_SENTIMENT.NEGATIVE';
      default:                 return 'FEEDBACK_SENTIMENT.PENDING';
    }
  }

  getCategoryLabel(category: FeedbackCategory): string {
    switch (category) {
      case FeedbackCategory.Product: return 'FEEDBACK_CATEGORY.PRODUCT';
      case FeedbackCategory.Service: return 'FEEDBACK_CATEGORY.SERVICE';
      case FeedbackCategory.Support: return 'FEEDBACK_CATEGORY.SUPPORT';
      default:                       return 'FEEDBACK_CATEGORY.GENERAL';
    }
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }

  getBarWidth(count: number): string {
    const analyzed = this.stats.total - this.stats.pending || 1;
    return (count / analyzed * 100) + '%';
  }

  submitFeedback(): void {
    if (!this.newFeedback.text?.trim()) {
      alert('Bitte Feedback Text eingeben.');
      return;
    }

    this.isSubmitting = true;

    const feedback: IFeedback = {
      id: IdDefault,
      author: this.newFeedback.author || 'Anonym',
      category: this.newFeedback.category || FeedbackCategory.General,
      rating: this.currentRating || 3,
      text: this.newFeedback.text,
      timestamp: new Date(),
      status: this.newFeedback.status || FeedbackStatus.Pending,
      sentiment: Sentiment.Pending,
      keywords: null,
      summary: null,
      sentimentScore: null,
      priority: null,
      response: null,
      createdOn: new Date()
    };

    this.feedbackService.create(feedback).subscribe({
      next: (created) => {
        this.feedbacks.unshift(created);
        this.updateStats();
        this.applyFilter();
        this.resetForm();
        this.isSubmitting = false;
      },
      error: (error) => {
        console.error('Error creating feedback:', error);
        this.isSubmitting = false;
      }
    });
  }

  resetForm(): void {
    this.newFeedback = {
      author: '',
      category: FeedbackCategory.General,
      rating: 0,
      text: '',
      status: FeedbackStatus.Pending,
      sentiment: Sentiment.Pending
    };
    this.currentRating = 0;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('de-AT', { 
      day: '2-digit', 
      month: 'short', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }

  parseKeywords(keywords: string | null): string[] {
    if (!keywords) return [];
    return keywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
  }
}
