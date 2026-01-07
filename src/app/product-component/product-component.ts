import { Component,inject } from '@angular/core';
import { CategoryService } from '../category-service';
import { ProductService } from '../product-service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-product-component',
   standalone: true,
  imports: [FormsModule],
  
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {
private productService = inject(ProductService);
private categoryService = inject(CategoryService);
 categories: any[] = [];
  products: any[] = [];
  product={id:0, name:'',price:0,category:{id:0}};
  isEdit=false;

   ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

   loadProducts(){
    this.productService.getAll().subscribe(data => 
      this.products = data);
  } 
  loadCategories(){
    this.categoryService.getAll().subscribe(data => 
      this.categories = data);
  } 
  
  saveProduct(){
    if(this.isEdit && this.product.id){
      this.productService.update(this.product.id,this.product).subscribe(() => {
        this.loadProducts();
      });
    } else{
      this.productService.add(this.product).subscribe(() =>
        this.loadProducts()
      );
    } 

      }
editProduct(p: any) {
  this.product = { ...p };
  this.isEdit = true;
}

      deleteProduct(id:number){
      this.productService.delete(id).subscribe(() => this.loadProducts());
    }
  
}

  