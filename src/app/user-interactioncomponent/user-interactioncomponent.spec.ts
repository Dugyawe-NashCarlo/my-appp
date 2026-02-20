import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserInteractioncomponent } from './user-interactioncomponent';

describe('UserInteractioncomponent', () => {
  let component: UserInteractioncomponent;
  let fixture: ComponentFixture<UserInteractioncomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserInteractioncomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserInteractioncomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
