//@CustomCode
import { IdType, IdDefault } from '@app/models/i-key-model';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { IQueryParams } from '@app/models/base/i-query-params';
import { IFeedback } from '@app-models/entities/app/i-feedback';
import { FeedbackBaseListComponent }from '@app/components/entities/app/feedback-base-list.component';
import { FeedbackEditComponent }from '@app/components/entities/app/feedback-edit.component';
import { FeedbackCategory } from '@app-enums/feedback-category';
import { FeedbackStatus } from '@app-enums/feedback-status';
import { Sentiment } from '@app-enums/sentiment';

@Component({
  standalone: true,
  selector:'app-feedback-list',
  imports: [ CommonModule, FormsModule, TranslateModule, RouterModule ],
  templateUrl: './feedback-list.component.html',
  styleUrl: './feedback-list.component.css'
})
export class FeedbackListComponent extends FeedbackBaseListComponent {
  //@CustomCode
  getCategoryLabel(category: FeedbackCategory): string {
    switch(category) {
      case FeedbackCategory.Product: return 'FEEDBACK_CATEGORY.PRODUCT';
      case FeedbackCategory.Service: return 'FEEDBACK_CATEGORY.SERVICE';
      case FeedbackCategory.Support: return 'FEEDBACK_CATEGORY.SUPPORT';
      case FeedbackCategory.General: return 'FEEDBACK_CATEGORY.GENERAL';
      default: return '';
    }
  }

  getCategoryBadgeClass(category: FeedbackCategory): string {
    switch(category) {
      case FeedbackCategory.Product: return 'bg-primary text-white';
      case FeedbackCategory.Service: return 'bg-success text-white';
      case FeedbackCategory.Support: return 'bg-warning text-dark';
      case FeedbackCategory.General: return 'bg-secondary text-white';
      default: return 'bg-secondary text-white';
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

  getStatusBadgeClass(status: FeedbackStatus): string {
    switch(status) {
      case FeedbackStatus.Pending: return 'bg-secondary text-white';
      case FeedbackStatus.Reviewed: return 'bg-info text-white';
      case FeedbackStatus.Approved: return 'bg-success text-white';
      case FeedbackStatus.Rejected: return 'bg-danger text-white';
      default: return 'bg-secondary text-white';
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

  getSentimentIcon(sentiment: Sentiment): string {
    switch(sentiment) {
      case Sentiment.Positive: return 'bi bi-emoji-smile-fill text-success me-2';
      case Sentiment.Neutral: return 'bi bi-emoji-neutral-fill text-secondary me-2';
      case Sentiment.Negative: return 'bi bi-emoji-frown-fill text-danger me-2';
      case Sentiment.Pending: return 'bi bi-hourglass text-muted me-2';
      default: return 'bi bi-circle text-muted me-2';
    }
  }

  getKeywordsArray(keywords: string | null): string[] {
    if (!keywords) {
      return [];
    }
    return keywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
  }
  //@CustomCodeEnd

  constructor()
  {
    super();
  }
  override ngOnInit(): void {
    super.ngOnInit();
    this.reloadData();
  }
  override prepareQueryParams(queryParams: IQueryParams): void {
    super.prepareQueryParams(queryParams);
    queryParams.filter = 'author.ToLower().Contains(@0) OR text.ToLower().Contains(@0) OR keywords.ToLower().Contains(@0) OR summary.ToLower().Contains(@0) OR response.ToLower().Contains(@0)';
  }
  protected override getItemKey(item: IFeedback): IdType {
    return item?.id || IdDefault;
  }
  override get pageTitle(): string {
    return 'Feedbacks';
  }
  override getEditComponent() {
    return FeedbackEditComponent;
  }
}
