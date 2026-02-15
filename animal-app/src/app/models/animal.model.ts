import { Animal } from './animal';

export class AnimalModel implements Animal {
  constructor(
    public name: string,
    public age: number,
    public type: string
  ) {}

  makeSound(): string {
    return `${this.name} says hello!`;
  }
}
