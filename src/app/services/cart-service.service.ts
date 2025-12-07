import { Injectable } from '@angular/core';
import { Producto } from '../interfaces/product.interface'
import { BehaviorSubject } from "rxjs"

@Injectable({
  providedIn: 'root'
})
export class CartServiceService {
  private _cart = new BehaviorSubject<Producto[]>([])
  constructor() { }

  addProduct(product: Producto){
    const currentProducts = this._cart.getValue()
    this._cart.next([...currentProducts, product])
  }

  get cart$() {
  return this._cart.asObservable();
}
}
