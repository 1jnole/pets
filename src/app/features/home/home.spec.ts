import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Home } from './home';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideTranslateService } from '@ngx-translate/core';

describe('Home', () => {
  let fixture: ComponentFixture<Home>;
  let component: Home;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideZonelessChangeDetection(), provideRouter([]), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the page layout wrapper', async () => {
    await fixture.whenStable();
    expect(fixture.debugElement.query(By.css('app-page-layout'))).toBeTruthy();
  });

  it('should render header with title section', async () => {
    await fixture.whenStable();
    const headerTitle = fixture.debugElement.query(By.css('.home-header__title-section h1'));
    expect(headerTitle).toBeTruthy();
  });

  it('should render a router outlet for content', async () => {
    await fixture.whenStable();
    expect(fixture.debugElement.query(By.css('router-outlet'))).toBeTruthy();
  });

  it('should have the main layout structure', async () => {
    await fixture.whenStable();
    expect(fixture.debugElement.query(By.css('.home-header'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('.home-header__title-section'))).toBeTruthy();
    expect(fixture.debugElement.query(By.css('.home-content'))).toBeTruthy();
  });
});
