import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { DecimalPipe, NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { Button } from '../../../../shared/ui/button/button';
import { PetsFacade } from '../../data-access/facades/pets.facade';

@Component({
  selector: 'app-pet-detail',
  imports: [NgOptimizedImage, TranslatePipe, Button, DecimalPipe],
  templateUrl: './pet-detail.html',
  styleUrl: './pet-detail.scss',
})
export class PetDetail {
  private readonly router = inject(Router);
  private readonly petsFacade = inject(PetsFacade);

  readonly pet = this.petsFacade.selectedPetWithHealth;
  readonly loading = this.petsFacade.detailLoading;
  readonly error = this.petsFacade.detailError;

  readonly petOfTheDayId = this.petsFacade.petOfTheDayId;

  readonly isPetOfTheDay = computed(() => {
    const currentPet = this.pet();
    const petOfDayId = this.petOfTheDayId();
    return currentPet !== null && petOfDayId !== null && currentPet.id === petOfDayId;
  });

  goBack(): void {
    this.router.navigate(['/home']);
  }
}
