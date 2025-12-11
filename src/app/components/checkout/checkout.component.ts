import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {

  totalItems: number = 0;
  totalPrice: number = 0;
  message: string = '';

  constructor(private productService: ProductService) {}

  checkoutForm = new FormGroup({
    customerName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    address: new FormControl('', Validators.required),
    paymentMethod: new FormControl('Card', Validators.required),
  });

  ngOnInit() {
    let products = this.productService.cartProducts;

    this.totalItems = products.length;
    this.totalPrice = products.reduce((sum: number, p: any) => sum + p.price, 0);
  }

  onSubmit() {
    if (this.checkoutForm.valid) {
      this.message = "Order placed successfully!";
      this.checkoutForm.reset();
    }
  }
}
