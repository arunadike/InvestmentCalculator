import { Component,signal } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './user-input/user-input.component';
import type { InvestmentInput } from './investment-input.model';
import { InvestmentResultsComponent } from "./investment-results/investment-results.component";
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  resultsData = signal< | undefined>(undefined);

  // Use the below code as a help
// e.g., integrate it into a service or component
// You may need to tweak it, depending on where and how you use it

 

}
