    
import { NgModule } from '@angular/core';
import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { InvestmentResultsComponent } from './investment-results/investment-results.component';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { UserInputModule } from './user-input/user-input.module';
@NgModule({
    imports: [UserInputModule,BrowserModule],
    declarations: [AppComponent,HeaderComponent,InvestmentResultsComponent],
    providers: [],
    bootstrap: [AppComponent]
})

export class AppModule{

}