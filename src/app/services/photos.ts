import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Injectable({
  providedIn: 'root',
})
export class Photos {
    
    async prendrePhoto() {
        let result = await Camera.getPhoto(
            {
                source : CameraSource.Camera,
                quality : 80,
                resultType : CameraResultType.DataUrl
            }
        );
        
       return result;
       
        
    }
    
    async choisirImage() {
       let result =  await Camera.pickImages(
            {
                limit: 3,
                quality : 90
            }
        )
        
        return result;
        
        
    }
  
}
