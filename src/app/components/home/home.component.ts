import {Component} from '@angular/core';
import {Camera, CameraResultType, CameraSource} from '@capacitor/camera';
import {Geolocation, Position} from '@capacitor/geolocation';
import {JsonPipe} from "@angular/common";
import { StatusBar, Style } from '@capacitor/status-bar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    JsonPipe
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {


  constructor() {
    // Display content under transparent status bar
    // StatusBar.setOverlaysWebView({ overlay: true });
  }

  imgURL: string | undefined = ''
  position: Position | undefined = undefined;
  takePicture = async () => {
    const image = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera
    });

    // image.webPath will contain a path that can be set as an image src.
    // You can access the original file using image.path, which can be
    // passed to the Filesystem API to read the raw data of the image,
    // if desired (or pass resultType: CameraResultType.Base64 to getPhoto)
    var imageUrl = image.webPath;

    // Can be set to the src of an image now
    this.imgURL = imageUrl;
  };

  async getCurrentPosition() {
    this.position = await Geolocation.getCurrentPosition();
  }


  setStatusBarStyleDark = async () => {
    await StatusBar.setStyle({ style: Style.Dark });
  };

  setStatusBarStyleLight = async () => {
    await StatusBar.setStyle({ style: Style.Light });
  };

  setStatusBackgroundColor = async () => {
    await StatusBar.setBackgroundColor({ color: "#0fb1f2" });
  };

  hideStatusBar = async () => {
    await StatusBar.hide();
  };

  showStatusBar = async () => {
    await StatusBar.show();
  };
}
