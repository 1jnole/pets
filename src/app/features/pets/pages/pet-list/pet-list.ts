import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { TranslatePipe } from '@ngx-translate/core';
import { Pet } from '../../domain/interfaces/pet.interface';
import { SortControls } from '../../ui/sort-controls/sort-controls';
import { PetCard } from '../../ui/pet-card/pet-card';
import { Button } from '../../../../shared/ui/button/button';
import { SortChangeEvent } from '../../domain/interfaces/sort-controls.interface';
import { PetsFacade } from '../../data-access/facades/pets.facade';
import { PetWithHealth } from '../../data-access/store/pets.store';

@Component({
  selector: 'app-pet-list',
  imports: [ScrollingModule, PetCard, SortControls, Button, TranslatePipe],
  templateUrl: './pet-list.html',
  styleUrl: './pet-list.scss',
})
export class PetList {
  private readonly router = inject(Router);
  readonly petsFacade = inject(PetsFacade);

  readonly ITEM_SIZE: number = 370;

  readonly petOfTheDayId = this.petsFacade.petOfTheDayId;
  readonly trackByPetId = (_index: number, pet: Pet): number => pet.id;

  constructor() {
    this.petsFacade.loadPets();
  }

  onSortChange(event: SortChangeEvent): void {
    this.petsFacade.setSort(event.field, event.direction);
  }

  onScrollIndexChange(index: number): void {
    const pets: PetWithHealth[] = this.petsFacade.petsWithHealth();
    const totalItems: number = pets.length;

    if (totalItems === 0) return;

    const itemsFromEnd: number = totalItems - index;
    const threshold: number = Math.max(8, Math.floor(totalItems * 0.15));

    if (itemsFromEnd <= threshold && this.petsFacade.hasMore() && !this.petsFacade.loading()) {
      this.petsFacade.loadMorePets();
    }
  }

  onCardClick(petId: number): void {
    this.router.navigate(['/home/pet', petId]);
  }

  scrollToPetOfTheDay(): void {
    const petOfTheDayId: number | null = this.petsFacade.petOfTheDayId();

    if (petOfTheDayId !== null) {
      this.router.navigate(['/home/pet', petOfTheDayId]);
    }
  }
}
