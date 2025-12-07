import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router'
import { ProductService } from '../../services/product.service'
import { Producto } from '../../interfaces/product.interface'
import { CartServiceService } from '../../services/cart-service.service'

@Component({
  selector: 'app-product-detail',
  standalone: false,
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css'
  
})
export class ProductDetailComponent implements OnInit{
    producto!: Producto
    hayError: boolean = false

  constructor(
    private route: ActivatedRoute, 
    private productService : ProductService,
    private cartService : CartServiceService
  ){}
  ngOnInit(){
    this.productService.getProduct (this.route.snapshot.paramMap.get('id')! ).subscribe(
      {
        next : data => this.producto = data,
        error : err => this.hayError = true
      }
      
    )
  }

  addToCart(){
    if (this.producto) {
          this.cartService.addProduct(this.producto)
    }
  }
}
