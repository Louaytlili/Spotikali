import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({ standalone:true, selector:'app-btn',
  imports:[CommonModule],
  template:`<button class="h-10 w-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10"></button>` })
export class ButtonComponent{}
