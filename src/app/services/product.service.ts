import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http'
import {Producto} from '../interfaces/product.interface'

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http : HttpClient) { }

  getProducts(){
    return this.http.get<Producto[]>("https://fakestoreapi.com/products")
  }

  getProduct(id: string){
    return this.http.get<Producto>(`https://fakestoreapi.com/products/${id}`)
  }
}
