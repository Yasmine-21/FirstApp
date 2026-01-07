import { Routes } from '@angular/router';

import { ProductComponent } from './product-component/product-component';
import { CategoryComponent } from './category-component/category-component';

export const routes: Routes = [
  { path: 'categories', component: CategoryComponent},
  { path: 'products', component: ProductComponent },
  { path: '', redirectTo: 'categories', pathMatch: 'full' }
];