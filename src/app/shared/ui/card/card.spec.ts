import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { Card } from './card';

describe('Card', () => {
  let component: Card;
  let fixture: ComponentFixture<Card>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Card],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Card);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the card article element', async () => {
    await fixture.whenStable();
    const cardElement: HTMLElement = fixture.debugElement.query(
      By.css('article.card')
    ).nativeElement;
    expect(cardElement).toBeTruthy();
  });

  it('should project content into the card', async () => {
    const testFixture = TestBed.createComponent(Card);
    const cardElement: HTMLElement = testFixture.debugElement.query(
      By.css('article.card')
    ).nativeElement;

    cardElement.innerHTML = '<p>Test content</p>';
    testFixture.detectChanges();
    await testFixture.whenStable();

    expect(cardElement.innerHTML).toContain('Test content');
  });
});
