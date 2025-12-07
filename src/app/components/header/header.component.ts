import { Component, OnInit } from '@angular/core';
import { CartServiceService } from '../../services/cart-service.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  cartCount: number = 0;
  constructor(private cartService: CartServiceService) { }
  ngOnInit() {
    this.cartService.cart$.subscribe(products => {
      console.log('Productos en carrito:', products);
      this.cartCount = products.length;
    });
  }
}
