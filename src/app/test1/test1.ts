import { Component, inject,OnInit } from '@angular/core';
import{FormsModule} from'@angular/forms';
import{Test} from '../test';
@Component({
  selector: 'app-test1',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './test1.html',
  styleUrl: './test1.css',
})
export class Test1 {
  private service=inject(Test);
  categories:any[]=[];
  categoryName:string='';
  editId:number | null=null;

  ngOnInit():void{
    this.loadCategory();
  }

  
loadCategory() {
  this.service.getAllcategories().subscribe( res => 

    this.categories=res);
  }
addCategory(){
  if(!this.categoryName.trim()) return ;
  this.service.addCategories({nameCat: this.categoryName}).subscribe( () => {
  this.categoryName='';
  this.loadCategory(); });

}
editCategory(cat:any){
  this.categoryName=cat.nameCat;
  this.editId=cat.id; }
  

 
updateCategory(){
  if (this.editId == null || !this.categoryName.trim() ) return;
  this.service.updateCategories(this.editId, {nameCat :this.categoryName}).subscribe(()=> { 
    this.loadCategory();
    this.editId=null; 
    this.categoryName='';
  });
 }
deleteCategory(id:number):void{
  this.service.deleteCategories(id).subscribe(() =>
  this.loadCategory()); 
}

  
}
