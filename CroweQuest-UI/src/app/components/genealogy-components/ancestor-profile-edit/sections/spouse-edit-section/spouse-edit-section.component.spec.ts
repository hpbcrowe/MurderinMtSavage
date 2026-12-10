import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AncestorProfile } from 'src/app/models/genealogy/ancestor-profile.model';
import { SpouseEditSectionComponent } from './spouse-edit-section.component';

describe('SpouseEditSectionComponent', () => {
  let component: SpouseEditSectionComponent;
  let fixture: ComponentFixture<SpouseEditSectionComponent>;
  let formBuilder: FormBuilder;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SpouseEditSectionComponent],
      imports: [FormsModule, ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SpouseEditSectionComponent);
    component = fixture.componentInstance;
    formBuilder = new FormBuilder();

    component.ancestorProfileForm = formBuilder.group({
      gender: ['Male'],
      wifeAncestorProfileId: [null],
      husbandAncestorProfileId: [null]
    });
  });

  it('renders the spouse selector and emits the selected ancestor', () => {
    component.eligibleSpouseAncestors = [new AncestorProfile(10, 'Anna', '', 'Crowe')];
    spyOn(component.selectedExistingSpouseIdChange, 'emit');

    fixture.detectChanges();

    const select: HTMLSelectElement = fixture.nativeElement.querySelector('select');
    expect(select.options.length).toBe(2);
    select.selectedIndex = 1;
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(component.selectedExistingSpouseIdChange.emit).toHaveBeenCalledWith(10);
  });

  it('renders multiple spouses and removes only the clicked one', () => {
    component.spouses = [
      { ancestorProfileId: 10, firstName: 'Mary' },
      { ancestorProfileId: 20, firstName: 'Jane' }
    ] as any;
    component.pendingSpouseIds = [20];
    spyOn(component.removeSpouse, 'emit');
    fixture.detectChanges();
    const items: NodeListOf<HTMLElement> = fixture.nativeElement.querySelectorAll('li');
    expect(items.length).toBe(2);
    expect(items[1].textContent).toContain('save to add');
    (items[1].querySelector('.btn-outline-danger') as HTMLButtonElement).click();
    expect(component.removeSpouse.emit).toHaveBeenCalledWith(20);
  });

  it('highlights create wife button only when candidate name does not match an existing spouse option', () => {
    component.eligibleSpouseAncestors = [
      { ancestorProfileId: 11, firstName: 'Mary', middleName: '', lastName: 'Crowe' } as any
    ];

    component.newWifeName = 'M';
    expect(component.getWifeCreateButtonHighlighted()).toBeFalse();

    component.newWifeName = 'Mary Crowe';
    expect(component.getWifeCreateButtonHighlighted()).toBeFalse();

    component.newWifeName = 'Anna Crowe';
    expect(component.getWifeCreateButtonHighlighted()).toBeTrue();
  });

  it('highlights create husband button only when candidate name does not match an existing spouse option', () => {
    component.eligibleSpouseAncestors = [
      { ancestorProfileId: 12, firstName: 'John', middleName: 'A', lastName: 'Crowe' } as any
    ];

    component.newHusbandName = 'J';
    expect(component.getHusbandCreateButtonHighlighted()).toBeFalse();

    component.newHusbandName = 'John A Crowe';
    expect(component.getHusbandCreateButtonHighlighted()).toBeFalse();

    component.newHusbandName = 'Mark Crowe';
    expect(component.getHusbandCreateButtonHighlighted()).toBeTrue();
  });
});
