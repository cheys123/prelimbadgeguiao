import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app'; // This matches "export class App"

bootstrapApplication(App)
  .catch((err) => console.error(err));