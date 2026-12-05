import { Component, ChangeDetectionStrategy } from '@angular/core';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-4xl font-bold mb-4">Welcome</h1>
      <p class="text-lg">This is the home page of your application.</p>
    </div>
  `
})
export class HomeComponent {} 