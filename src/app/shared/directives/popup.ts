import {
  AfterViewInit,
  Directive,
  ElementRef,
  HostListener,
  inject,
  Input,
  Renderer2,
} from '@angular/core';
import { rawListeners } from 'process';

@Directive({
  selector: '[appPopup]',
})
export class Popup implements AfterViewInit {
  private readonly el = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  mydiv!: HTMLElement;
  @Input() msg!: string;

  ngAfterViewInit(): void {}

  @HostListener('mouseenter')
  addpopup(): void {
    this.renderer.setStyle(this.el.nativeElement, 'position', 'relative');

    this.mydiv = this.renderer.createElement('div');

    this.renderer.setStyle(this.mydiv, 'position', 'absolute');
    this.renderer.setStyle(this.mydiv, 'bottom', '100%');
    this.renderer.setStyle(this.mydiv, 'left', '0');
    this.renderer.setStyle(this.mydiv, 'z-index', '999');
    this.renderer.setStyle(this.mydiv, 'background-color', 'black');
    this.renderer.setStyle(this.mydiv, 'border-radius', '7px');
    this.renderer.setStyle(this.mydiv, 'color', 'white');
    this.renderer.setStyle(this.mydiv, 'padding', '5px 10px');

    this.mydiv.innerText = this.msg;

    this.renderer.appendChild(this.el.nativeElement, this.mydiv);
  }

  @HostListener('mouseleave')
  removepopup(): void {
    this.renderer.removeChild(this.el.nativeElement, this.mydiv);
  }
}
