//@CustomCode
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { FeedbackBaseEditComponent }from '@app/components/entities/app/feedback-base-edit.component';
import { FeedbackCategory } from '@app-enums/feedback-category';
import { FeedbackStatus } from '@app-enums/feedback-status';
import { Sentiment } from '@app-enums/sentiment';

@Component({
  standalone: true,
  selector:'app-feedback-edit',
  imports: [ CommonModule, FormsModule, TranslateModule],
  templateUrl: './feedback-edit.component.html',
  styleUrl: './feedback-edit.component.css'
})
export class FeedbackEditComponent extends FeedbackBaseEditComponent {
  //@CustomCode
  // Arrays für Dropdowns
  public categories = Object.values(FeedbackCategory).filter(v => typeof v === 'number') as number[];
  public statuses = Object.values(FeedbackStatus).filter(v => typeof v === 'number') as number[];
  public sentiments = Object.values(Sentiment).filter(v => typeof v === 'number') as number[];

  public override get title(): string {
    return this.editMode ? 'FEEDBACK_EDIT.EDIT_TITLE' : 'FEEDBACK_EDIT.CREATE_TITLE';
  }

  getCategoryLabel(category: FeedbackCategory): string {
    switch(category) {
      case FeedbackCategory.Product: return 'FEEDBACK_CATEGORY.PRODUCT';
      case FeedbackCategory.Service: return 'FEEDBACK_CATEGORY.SERVICE';
      case FeedbackCategory.Support: return 'FEEDBACK_CATEGORY.SUPPORT';
      case FeedbackCategory.General: return 'FEEDBACK_CATEGORY.GENERAL';
      default: return '';
    }
  }

  getStatusLabel(status: FeedbackStatus): string {
    switch(status) {
      case FeedbackStatus.Pending: return 'FEEDBACK_STATUS.PENDING';
      case FeedbackStatus.Reviewed: return 'FEEDBACK_STATUS.REVIEWED';
      case FeedbackStatus.Approved: return 'FEEDBACK_STATUS.APPROVED';
      case FeedbackStatus.Rejected: return 'FEEDBACK_STATUS.REJECTED';
      default: return '';
    }
  }

  getSentimentLabel(sentiment: Sentiment): string {
    switch(sentiment) {
      case Sentiment.Pending: return 'FEEDBACK_SENTIMENT.PENDING';
      case Sentiment.Positive: return 'FEEDBACK_SENTIMENT.POSITIVE';
      case Sentiment.Neutral: return 'FEEDBACK_SENTIMENT.NEUTRAL';
      case Sentiment.Negative: return 'FEEDBACK_SENTIMENT.NEGATIVE';
      default: return '';
    }
  }
  //@CustomCodeEnd
}
