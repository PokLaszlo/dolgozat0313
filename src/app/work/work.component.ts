import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-work',
  imports: [ReactiveFormsModule,],
  templateUrl: './work.component.html',
  styleUrl: './work.component.css',
})
export class WorkComponent {
  private builder=inject(FormBuilder)
  workForm = this.builder.group({
    projectName:["",[Validators.required,Validators.minLength(3)]],
    date:["",[Validators.required]],
    workedHours:["",[Validators.required,Validators.min(0.5),Validators.max(12)]],
    description:["",[Validators.required,Validators.maxLength(30)]]
  })
  submitWork(){
    console.log("leadva")
  }
}
