import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostListener,
  inject,
  Renderer2,
} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  private readonly el = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  addstyle(color: string) {
    //this.el.nativeElement.style.color = color;
    this.renderer.setStyle(this.el.nativeElement, 'color', color);
  }

  @HostListener('mouseenter')
  mouseenter(): void {
    this.addstyle('blue');
  }

  @HostListener('mouseleave')
  mouseleave(): void {
    this.addstyle('');
  }
}
