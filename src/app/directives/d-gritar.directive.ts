import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[dGritar]'
})
export class DGritarDirective {

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter')
  encima() {
    this.el.nativeElement.style.color = 'red';
  }

  @HostListener('mouseleave')
  fuera() {
    this.el.nativeElement.style.color = '';
  }
}
