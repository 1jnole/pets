import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { provideTranslateService } from '@ngx-translate/core';
import { SortControls } from './sort-controls';
import { SortKey, SortDir } from '../../domain/types/query-params.type';
import { SortChangeEvent } from '../../domain/interfaces/sort-controls.interface';

describe('SortControls', () => {
  let component: SortControls;
  let fixture: ComponentFixture<SortControls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SortControls],
      providers: [provideZonelessChangeDetection(), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(SortControls);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the sort controls wrapper', async () => {
    await fixture.whenStable();
    const wrapperElement: HTMLElement = fixture.debugElement.query(
      By.css('.sort-controls')
    ).nativeElement;
    expect(wrapperElement).toBeTruthy();
  });

  it('should render all sort buttons', async () => {
    await fixture.whenStable();
    const buttons: HTMLButtonElement[] = fixture.debugElement
      .queryAll(By.css('.sort-controls__button'))
      .map((el) => el.nativeElement);
    expect(buttons.length).toBe(5);
  });

  it('should emit sortChange event when clicking a button', async () => {
    await fixture.whenStable();
    let emittedEvent: SortChangeEvent | undefined;
    component.sortChange.subscribe((event: SortChangeEvent) => {
      emittedEvent = event;
    });

    const buttons: HTMLButtonElement[] = fixture.debugElement
      .queryAll(By.css('.sort-controls__button'))
      .map((el) => el.nativeElement);

    buttons[0].click();
    fixture.detectChanges();

    expect(emittedEvent).toBeDefined();
    expect(emittedEvent?.field).toBe('name');
    expect(emittedEvent?.direction).toBe('asc');
  });

  it('should toggle direction when clicking the same field twice', async () => {
    await fixture.whenStable();
    const events: SortChangeEvent[] = [];
    component.sortChange.subscribe((event: SortChangeEvent) => {
      events.push(event);
    });

    fixture.componentRef.setInput('currentField', 'weight' as SortKey);
    fixture.componentRef.setInput('currentDirection', 'asc' as SortDir);
    fixture.detectChanges();
    await fixture.whenStable();

    component.onSortChange('weight');
    fixture.detectChanges();

    expect(events[0].field).toBe('weight');
    expect(events[0].direction).toBe('desc');
  });

  it('should set direction to asc when clicking a different field', async () => {
    await fixture.whenStable();
    const events: SortChangeEvent[] = [];
    component.sortChange.subscribe((event: SortChangeEvent) => {
      events.push(event);
    });

    fixture.componentRef.setInput('currentField', 'weight' as SortKey);
    fixture.componentRef.setInput('currentDirection', 'desc' as SortDir);
    fixture.detectChanges();
    await fixture.whenStable();

    component.onSortChange('name');
    fixture.detectChanges();

    expect(events[0].field).toBe('name');
    expect(events[0].direction).toBe('asc');
  });

  it('should apply active class to the current field button', async () => {
    fixture.componentRef.setInput('currentField', 'height' as SortKey);
    fixture.detectChanges();
    await fixture.whenStable();

    const buttons: HTMLButtonElement[] = fixture.debugElement
      .queryAll(By.css('.sort-controls__button'))
      .map((el) => el.nativeElement);

    const activeButtons = buttons.filter((btn) =>
      btn.classList.contains('sort-controls__button--active')
    );

    expect(activeButtons.length).toBe(1);
  });

  it('should show arrow indicator for active field', async () => {
    fixture.componentRef.setInput('currentField', 'weight' as SortKey);
    fixture.componentRef.setInput('currentDirection', 'asc' as SortDir);
    fixture.detectChanges();
    await fixture.whenStable();

    const arrow: HTMLElement | null = fixture.debugElement.query(
      By.css('.sort-controls__button-arrow')
    )?.nativeElement;

    expect(arrow).toBeTruthy();
    expect(arrow?.textContent?.trim()).toBe('↑');
  });

  it('should show descending arrow when direction is desc', async () => {
    fixture.componentRef.setInput('currentField', 'length' as SortKey);
    fixture.componentRef.setInput('currentDirection', 'desc' as SortDir);
    fixture.detectChanges();
    await fixture.whenStable();

    const arrow: HTMLElement | null = fixture.debugElement.query(
      By.css('.sort-controls__button-arrow')
    )?.nativeElement;

    expect(arrow).toBeTruthy();
    expect(arrow?.textContent?.trim()).toBe('↓');
  });
});
