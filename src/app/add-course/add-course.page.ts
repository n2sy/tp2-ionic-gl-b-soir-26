import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActionSheetController, ToastController } from '@ionic/angular';
import { Photos } from '../services/photos';
import { GestionCourse } from '../services/gestion-course';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.page.html',
  styleUrls: ['./add-course.page.scss'],
  standalone : false
})
export class AddCoursePage implements OnInit {
    formAdd = new FormGroup(
        {
            title : new FormControl('title par défaut', Validators.required),
            author : new FormControl(null, [Validators.required]),
            logo : new FormControl(),
        }
    );
    submitHandler() {
        
      this.courseSer.addCourse(
        {
            ...this.formAdd.value,
            keywords : this.tabKeywords,
            photos : this.tabPhotos
            
        }
      );
      this.presentToast("Cours ajouté avec succès", "success");
      this.router.navigateByUrl("/home")
      
    }
    inputKeyword = '';
    tabKeywords = [];
    tabPhotos = [];
    toastCtrl = inject(ToastController);
    sheetCtrl = inject(ActionSheetController);
    courseSer = inject(GestionCourse);
    router = inject(Router);
    photoSer = inject(Photos);
    
    async presentToast(message, cl) {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 1500,
      position: 'bottom',
      color : cl
    });

    await toast.present();
  }

  constructor() { }
  
  async presentActionSheet() {
    const actionSheet = await this.sheetCtrl.create({
      header: 'Ajouter une photo',
      buttons: [
        {
            text : "Prendre une photo",
            icon : 'camera',
            handler : () => {
                this.photoSer.prendrePhoto();
            }
        },
        {
            text : "Choisir depuis la galerie",
            icon : 'image',
            handler : async () => {
                let objResult = await this.photoSer.choisirImage();
                for (const element of objResult.photos) {
                    this.tabPhotos.push(element.webPath);
                }
                console.log(this.tabPhotos);
                
            }
        }
       
      ],
    });

    await actionSheet.present();
  }
  
  addKeyword(evt) {
    // console.log(evt);
    if(this.tabKeywords.indexOf(this.inputKeyword) == -1)
        this.tabKeywords.push(this.inputKeyword);
    else
        this.presentToast("Mot-clé existant", "warning")
    
    this.inputKeyword = ''
    
  }
  
  deleteKeyword(keywordToDelete) {
    let i = this.tabKeywords.indexOf(keywordToDelete) 
    this.tabKeywords.splice(i, 1)
  }

  ngOnInit() {
  }
  

}
