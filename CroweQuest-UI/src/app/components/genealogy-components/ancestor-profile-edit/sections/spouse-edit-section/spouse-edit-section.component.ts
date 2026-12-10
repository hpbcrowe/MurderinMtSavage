import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { AncestorProfile } from 'src/app/models/genealogy/ancestor-profile.model';
import { AncestorRelativeSummary } from 'src/app/models/genealogy/ancestor-relative-summary.model';

@Component({
  selector: 'app-spouse-edit-section',
  templateUrl: './spouse-edit-section.component.html'
})
export class SpouseEditSectionComponent {
  @Input() ancestorProfileForm!: FormGroup;
  @Input() eligibleSpouseAncestors: AncestorProfile[] = [];
  @Input() spouses: AncestorRelativeSummary[] = [];
  @Input() pendingSpouseIds: number[] = [];
  @Input() selectedExistingSpouseId: number | null = null;

  @Input() newWifeName = '';
  @Input() newHusbandName = '';

  @Input() isCreatingWife = false;
  @Input() isCreatingHusband = false;
  @Input() isRemovingSpouse = false;

  @Input() recentlyCreatedWife: AncestorProfile | null = null;
  @Input() recentlyCreatedHusband: AncestorProfile | null = null;

  @Output() newWifeNameChange = new EventEmitter<string>();
  @Output() newHusbandNameChange = new EventEmitter<string>();

  @Output() removeSpouse = new EventEmitter<number>();
  @Output() selectedExistingSpouseIdChange = new EventEmitter<number | null>();
  @Output() addExistingSpouse = new EventEmitter<void>();
  @Output() createAndAssignWife = new EventEmitter<void>();
  @Output() createAndAssignHusband = new EventEmitter<void>();
  @Output() openAncestorProfile = new EventEmitter<number>();

  getWifeCreateButtonHighlighted(): boolean {
    const candidateName = this.newWifeName.trim();
    if (!candidateName || candidateName.length < 2) {
      return false;
    }

    const matchingAncestor = this.eligibleSpouseAncestors.find((ancestor) => {
      const fullName = this.formatAncestorName(ancestor).toLowerCase();
      return fullName.includes(candidateName.toLowerCase());
    });

    return !matchingAncestor;
  }

  getHusbandCreateButtonHighlighted(): boolean {
    const candidateName = this.newHusbandName.trim();
    if (!candidateName || candidateName.length < 2) {
      return false;
    }

  
    const matchingAncestor = this.eligibleSpouseAncestors.find((ancestor) => {
      const fullName = this.formatAncestorName(ancestor).toLowerCase();
      return fullName.includes(candidateName.toLowerCase());
    });

    return !matchingAncestor;
  }

  private formatAncestorName(ancestor: AncestorProfile): string {
    return [ancestor.firstName, ancestor.middleName, ancestor.lastName].filter(Boolean).join(' ');
  }
}
