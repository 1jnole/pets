import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { Button } from './button';

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render with default values', async () => {
    await fixture.whenStable();
    const buttonElement: HTMLButtonElement = fixture.debugElement.query(
      By.css('button')
    ).nativeElement;

    expect(buttonElement.getAttribute('data-variant')).toBe('primary');
    expect(buttonElement.getAttribute('data-size')).toBe('md');
    expect(buttonElement.type).toBe('button');
    expect(buttonElement.disabled).toBeFalse();
  });

  it('should render with primary variant', async () => {
    fixture.componentRef.setInput('variant', 'primary');
    fixture.detectChanges();
    await fixture.whenStable();

    const buttonElement: HTMLButtonElement = fixture.debugElement.query(
      By.css('button')
    ).nativeElement;
    expect(buttonElement.getAttribute('data-variant')).toBe('primary');
  });

  it('should render with small size', async () => {
    fixture.componentRef.setInput('size', 'sm');
    fixture.detectChanges();
    await fixture.whenStable();

    const buttonElement: HTMLButtonElement = fixture.debugElement.query(
      By.css('button')
    ).nativeElement;
    expect(buttonElement.getAttribute('data-size')).toBe('sm');
  });

  it('should render as disabled when disabled input is true', async () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    await fixture.whenStable();

    const buttonElement: HTMLButtonElement = fixture.debugElement.query(
      By.css('button')
    ).nativeElement;
    expect(buttonElement.disabled).toBeTrue();
  });

  it('should project content into button', async () => {
    const customFixture = TestBed.createComponent(Button);
    const buttonDebugElement = customFixture.debugElement.query(By.css('button'));
    buttonDebugElement.nativeElement.textContent = 'Click me';
    customFixture.detectChanges();
    await customFixture.whenStable();

    const buttonElement: HTMLButtonElement = buttonDebugElement.nativeElement;
    expect(buttonElement.textContent?.trim()).toBe('Click me');
  });
});
