import { Component } from '@angular/core';
import { HomeMainComponent } from './home/main';
import { WhoWeAreComponent } from './home/who';
import { SlogansComponent } from './home/slogans';
import { TimelineComponent } from './home/timeline';
import { TopProductsComponent } from './home/top';
import { EventsComponent } from './home/events';
import { PaymentsComponent } from './home/pays';
import { CarouselComponent } from './home/carousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HomeMainComponent,
    WhoWeAreComponent,
    SlogansComponent,
    TimelineComponent,
    TopProductsComponent,
    EventsComponent,
    PaymentsComponent,
    CarouselComponent
  ],
  template: `
    <div class="pb-40">
      <app-home-main></app-home-main>
      <div class="max-w-7xl mx-auto px-4">
        <app-carousel></app-carousel>
        <app-who-we-are></app-who-we-are>
        <app-slogans></app-slogans>
        <app-top-products></app-top-products>
        <app-timeline></app-timeline>
        <app-events></app-events>
        <app-payments></app-payments>
      </div>
    </div>
  `
})
export class HomePageComponent {}
