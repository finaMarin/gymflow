import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-boto',
  styleUrl: './boto.css',
  templateUrl: './boto.html',
})
export class Boto {
  // Propietats d'entrada amb valor per defecte
  variant = input<'primary' | 'secondary'>('primary');
  disabled = input(false);

  // Colors segons la variant, sempre amb parelles de tokens
  colors = computed(() =>
    this.variant() === 'primary' ? 'bg-primary text-on-primary' : 'bg-secondary text-on-secondary',
  );
}
