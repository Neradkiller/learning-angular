import { Component, OnInit } from '@angular/core';
import { Producto } from '../../interfaces/product.interface';
import { ProductService} from '../../services/product.service'
import { CartServiceService} from '../../services/cart-service.service'

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{
  productos: Producto[] = [];
  hayError: boolean = false
  constructor(private productService : ProductService, private cartService : CartServiceService){}
  ngOnInit(){
    this.productService.getProducts().subscribe(
      {
        next : data => this.productos = data,
        error : err => this.hayError = true
      }
      
    )
  }
  onAddToCart(producto: Producto){
    this.cartService.addProduct(producto)
  }
}
