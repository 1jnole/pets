import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection, WritableSignal, signal } from '@angular/core';
import { provideRouter, Router } from '@angular/router';
import { By } from '@angular/platform-browser';
import { provideTranslateService } from '@ngx-translate/core';
import { PetList } from './pet-list';
import { PetsFacade } from '../../data-access/facades/pets.facade';
import { PetWithHealth } from '../../data-access/store/pets.store';
import { SortKey, SortDir } from '../../domain/types/query-params.type';
import { mockPetsWithHealth } from '../../data-access/api/mock-pets.mock';

interface MockPetsFacade {
  petsWithHealth: WritableSignal<PetWithHealth[]>;
  loading: WritableSignal<boolean>;
  hasMore: WritableSignal<boolean>;
  currentSortField: WritableSignal<SortKey | null>;
  currentSortDir: WritableSignal<SortDir>;
  petOfTheDayId: WritableSignal<number | null>;
  loadPets: jasmine.Spy;
  setSort: jasmine.Spy;
  loadMorePets: jasmine.Spy;
}

describe('PetList', () => {
  let component: PetList;
  let fixture: ComponentFixture<PetList>;
  let mockFacade: MockPetsFacade;
  let router: Router;

  beforeEach(async () => {
    mockFacade = {
      petsWithHealth: signal<PetWithHealth[]>([]),
      loading: signal(false),
      hasMore: signal(true),
      currentSortField: signal<SortKey | null>(null),
      currentSortDir: signal<SortDir>('asc'),
      petOfTheDayId: signal<number | null>(null),
      loadPets: jasmine.createSpy('loadPets'),
      setSort: jasmine.createSpy('setSort'),
      loadMorePets: jasmine.createSpy('loadMorePets'),
    };

    await TestBed.configureTestingModule({
      imports: [PetList],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        provideTranslateService(),
        { provide: PetsFacade, useValue: mockFacade },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(PetList);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadPets on initialization', () => {
    expect(mockFacade.loadPets).toHaveBeenCalled();
  });

  it('should render sort controls', async () => {
    await fixture.whenStable();
    const sortControls: HTMLElement | null = fixture.debugElement.query(
      By.css('app-sort-controls')
    )?.nativeElement;
    expect(sortControls).toBeTruthy();
  });

  it('should render virtual scroll viewport', async () => {
    await fixture.whenStable();
    const viewport: HTMLElement | null = fixture.debugElement.query(
      By.css('cdk-virtual-scroll-viewport')
    )?.nativeElement;
    expect(viewport).toBeTruthy();
  });

  it('should render pet cards when pets are loaded', async () => {
    mockFacade.petsWithHealth.set(mockPetsWithHealth);
    TestBed.tick();
    fixture.detectChanges();
    await fixture.whenStable();

    const petCards = fixture.debugElement.queryAll(By.css('app-pet-card'));
    expect(petCards.length).toBe(mockPetsWithHealth.length);
  });

  it('should call setSort when sort changes', () => {
    const sortEvent = { field: 'weight' as SortKey, direction: 'asc' as SortDir };
    component.onSortChange(sortEvent);

    expect(mockFacade.setSort).toHaveBeenCalledWith('weight', 'asc');
  });

  it('should trigger loadMorePets when scrolling near end', () => {
    mockFacade.petsWithHealth.set(mockPetsWithHealth);
    mockFacade.loading.set(false);
    mockFacade.hasMore.set(true);
    TestBed.tick();

    component.onScrollIndexChange(0);

    expect(mockFacade.loadMorePets).toHaveBeenCalled();
  });

  it('should navigate to pet detail on card click', () => {
    spyOn(router, 'navigate');
    component.onCardClick(1);
    expect(router.navigate).toHaveBeenCalledWith(['/home/pet', 1]);
  });

  it('should render the Pet of the Day button', async () => {
    await fixture.whenStable();
    const petOfDayButton = fixture.debugElement.query(By.css('.pet-of-day-button'));
    expect(petOfDayButton).toBeTruthy();
  });

  it('should navigate to pet detail when Pet of the Day button is clicked', () => {
    mockFacade.petOfTheDayId.set(42);
    spyOn(router, 'navigate');

    component.scrollToPetOfTheDay();

    expect(router.navigate).toHaveBeenCalledWith(['/home/pet', 42]);
  });

  it('should not navigate when Pet of the Day button is clicked and petOfTheDayId is null', () => {
    mockFacade.petOfTheDayId.set(null);
    spyOn(router, 'navigate');

    component.scrollToPetOfTheDay();

    expect(router.navigate).not.toHaveBeenCalled();
  });
});
