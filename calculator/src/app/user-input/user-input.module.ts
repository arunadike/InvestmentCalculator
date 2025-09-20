
import { NgModule } from "@angular/core";
import { UserInputComponent } from "./user-input.component";
import { FormsModule } from "@angular/forms";
@NgModule({
    imports: [FormsModule],
    declarations: [UserInputComponent],
    exports: [UserInputComponent]
})

export class UserInputModule {

}