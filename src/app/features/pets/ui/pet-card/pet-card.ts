import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Card } from '../../../../shared/ui/card/card';
import { HealthInfo } from '../../domain/interfaces/health.interface';
import { NgOptimizedImage } from '@angular/common';
import { PetWithHealth } from '../../data-access/store/pets.store';

@Component({
  selector: 'app-pet-card',
  imports: [Card, TranslatePipe, NgOptimizedImage],
  templateUrl: './pet-card.html',
  styleUrl: './pet-card.scss',
})
export class PetCard {
  pet = input.required<PetWithHealth>();
  health = input<HealthInfo | null>(null);
  isPetOfTheDay = input<boolean>(false);

  cardClick = output<number>();
}
