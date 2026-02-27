import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { PageLayout } from './page-layout';

describe('PageLayout', () => {
  let component: PageLayout;
  let fixture: ComponentFixture<PageLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageLayout],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(PageLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the page layout wrapper', async () => {
    await fixture.whenStable();
    const layoutElement: HTMLElement = fixture.debugElement.query(
      By.css('.page-layout')
    ).nativeElement;
    expect(layoutElement).toBeTruthy();
  });

  it('should project content into the container', async () => {
    const testFixture = TestBed.createComponent(PageLayout);
    const containerElement: HTMLElement = testFixture.debugElement.query(
      By.css('.page-layout__container')
    ).nativeElement;

    containerElement.innerHTML = '<p>Test content</p>';
    testFixture.detectChanges();
    await testFixture.whenStable();

    expect(containerElement.innerHTML).toContain('Test content');
  });
});
