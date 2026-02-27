import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, WritableSignal, signal } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { By } from '@angular/platform-browser';
import { provideTranslateService } from '@ngx-translate/core';
import { PetDetail } from './pet-detail';
import { PetsFacade } from '../../data-access/facades/pets.facade';
import { PetWithHealth } from '../../data-access/store/pets.store';
import { mockPetWithHealth } from '../../data-access/api/mock-pets.mock';

interface MockPetsFacade {
  selectedPetWithHealth: WritableSignal<PetWithHealth | null>;
  detailLoading: WritableSignal<boolean>;
  detailError: WritableSignal<string | null>;
  petOfTheDayId: WritableSignal<number | null>;
  loadPetById: jasmine.Spy;
}

describe('PetDetail', () => {
  let component: PetDetail;
  let fixture: ComponentFixture<PetDetail>;
  let mockFacade: MockPetsFacade;
  let router: Router;

  beforeEach(async () => {
    mockFacade = {
      selectedPetWithHealth: signal<PetWithHealth | null>(null),
      detailLoading: signal(false),
      detailError: signal<string | null>(null),
      petOfTheDayId: signal<number | null>(null),
      loadPetById: jasmine.createSpy('loadPetById'),
    };

    await TestBed.configureTestingModule({
      imports: [PetDetail],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideTranslateService(),
        { provide: PetsFacade, useValue: mockFacade },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PetDetail);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display loading state', async () => {
    mockFacade.detailLoading.set(true);
    TestBed.tick();
    fixture.detectChanges();
    await fixture.whenStable();

    const loadingElement: HTMLElement | null = fixture.debugElement.query(
      By.css('.pet-detail-loading')
    )?.nativeElement;
    expect(loadingElement).toBeTruthy();
  });

  it('should display error state', async () => {
    mockFacade.detailError.set('Pet not found');
    TestBed.tick();
    fixture.detectChanges();
    await fixture.whenStable();

    const errorElement: HTMLElement | null = fixture.debugElement.query(
      By.css('.pet-detail-error')
    )?.nativeElement;
    expect(errorElement).toBeTruthy();
  });

  it('should display pet details when loaded', async () => {
    mockFacade.selectedPetWithHealth.set(mockPetWithHealth);
    TestBed.tick();
    fixture.detectChanges();
    await fixture.whenStable();

    const detailElement: HTMLElement | null = fixture.debugElement.query(
      By.css('.pet-detail')
    )?.nativeElement;
    expect(detailElement).toBeTruthy();

    const nameElement: HTMLElement | null = fixture.debugElement.query(
      By.css('.pet-detail__name')
    )?.nativeElement;
    expect(nameElement?.textContent).toContain(mockPetWithHealth.name);
  });

  it('should navigate to home when goBack is called', () => {
    spyOn(router, 'navigate');
    component.goBack();
    expect(router.navigate).toHaveBeenCalledWith(['/home']);
  });
});
