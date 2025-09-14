import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../core/services/products/products.service';
import { log } from 'console';
import { Products } from '../../core/models/products/products.interface';
import { CardComponent } from '../../shared/components/card/card.component';
import { MainSliderComponent } from './components/main-slider/main-slider.component';
import { PopulerCategoriesComponent } from './components/populer-categories/populer-categories.component';
import { PopulerProductsComponent } from './components/populer-products/populer-products.component';

@Component({
  selector: 'app-home',
  imports: [
    CardComponent,
    MainSliderComponent,
    PopulerCategoriesComponent,
    PopulerProductsComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
