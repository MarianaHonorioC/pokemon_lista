import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FavoritosService {
  private favoritos: any[] = [];
  private favoritos$ = new BehaviorSubject<any[]>([]);

  constructor() {
    const data = localStorage.getItem('favoritos');
    if (data) {
      this.favoritos = JSON.parse(data);
      this.favoritos$.next(this.favoritos);
    }
  }

  getFavoritosObservable() {
    return this.favoritos$.asObservable();
  }

  adicionar(pokemon: any) {
    if (!this.favoritos.find((p) => p.id === pokemon.id)) {
      this.favoritos.push(pokemon);
      localStorage.setItem('favoritos', JSON.stringify(this.favoritos));
      this.favoritos$.next(this.favoritos);
    }
  }

  remover(id: number) {
    this.favoritos = this.favoritos.filter((p) => p.id !== id);
    localStorage.setItem('favoritos', JSON.stringify(this.favoritos));
    this.favoritos$.next(this.favoritos);
  }
}
