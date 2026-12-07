import { Directive, Input } from '@angular/core'
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator
} from '@angular/forms'

@Directive({
  standalone: false,
  selector: '[appMinLength]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: MinLengthDirective,
      multi: true
    }
  ]
})
export class MinLengthDirective implements Validator {

  @Input() appMinLength: number = 3

  validate(control: AbstractControl): ValidationErrors | null {

    const valor = control.value

    if (!valor) {
      return null
    }

    if (valor.length < this.appMinLength) {
      return {
        minLengthCustom: true
      }
    }

    return null
  }
}