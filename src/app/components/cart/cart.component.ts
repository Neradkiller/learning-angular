import { Component, OnInit } from '@angular/core';
import { Producto } from '../../interfaces/product.interface';
import { CartServiceService } from '../../services/cart-service.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit{
  total : number = 0
  productos : Producto[] = []

  constructor(private carService : CartServiceService){}
    ngOnInit(){
    this.carService.cart$.subscribe({
      next: (data: Producto[]) => {
        this.productos = data;
        this.total = 0
        data.forEach(producto => this.total += producto.price)
      }
    });
  }
}
