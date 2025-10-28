import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-suggestion-modal-content',
  template: `
    <div>
      <textarea rows="8" nz-input [(ngModel)]="editedText" aria-label="AI suggestion"></textarea>
      <div class="actions" style="margin-top:12px; text-align:right;">
        <button nz-button (click)="discard()">Discard</button>
        <button nz-button nzType="default" (click)="cancelEdit()">Edit</button>
        <button nz-button nzType="primary" (click)="accept()">Accept</button>
      </div>
    </div>
  `
})
export class SuggestionModalContentComponent {
  @Input() suggestion = '';
  editedText = '';

  onAccept?: () => void;
  onEdit?: (text: string) => void;
  onDiscard?: () => void;

  ngOnInit() {
    this.editedText = this.suggestion || '';
  }
  accept() {
    if (this.onAccept) this.onAccept();
  }
  cancelEdit() {
    if (this.onEdit) this.onEdit(this.editedText);
  }
  discard() {
    if (this.onDiscard) this.onDiscard();
  }
}
