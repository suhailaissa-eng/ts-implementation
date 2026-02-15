import { Injectable } from '@angular/core';
import { AnimalModel } from '../models/animal.model';

@Injectable({
  providedIn: 'root'
})
export class AnimalService {

  private animals: AnimalModel[] = [
    new AnimalModel('Buddy', 3, 'Dog'),
    new AnimalModel('Mimi', 2, 'Cat'),
    new AnimalModel('Luna', 1, 'Rabbit')
  ];

  getAnimals(): AnimalModel[] {
    return this.animals;
  }
}
