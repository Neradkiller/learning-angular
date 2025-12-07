import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Producto } from '../../interfaces/product.interface'

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input() product!: Producto;
  @Output() addToCart = new EventEmitter<Producto>()

  add(){this.addToCart.emit(this.product)}
}
