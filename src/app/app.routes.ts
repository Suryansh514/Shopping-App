import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home.component';
import { AddProductComponent } from './components/product-form/product-form.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CheckoutComponent } from './components/checkout/checkout.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'add-product', component: AddProductComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'checkout', component: CheckoutComponent }
];
