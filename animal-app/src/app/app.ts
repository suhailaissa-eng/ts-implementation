import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnimalService } from './services/animal.service';
import { Animal } from './models/animal';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  animals: Animal[] = [];

  constructor(private animalService: AnimalService) {
    this.animals = this.animalService.getAnimals();
  }
}
