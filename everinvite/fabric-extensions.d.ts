// fabric-extensions.d.ts
import { fabric } from "fabric";

declare module "fabric" {
  interface Image {
    delay: any;
    frameWidth: any;
    framesLength: any;
    actualImage: any;
    id?: any;
  }
}
