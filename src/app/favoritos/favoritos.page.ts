import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FavoritosService } from '../services/favoritos.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './favoritos.page.html',
  styleUrls: ['./favoritos.page.scss'],
})
export class FavoritosPage implements OnInit {
  favoritos: any[] = [];

  constructor(private favoritosService: FavoritosService) {}

  ngOnInit() {
    this.favoritosService.getFavoritosObservable().subscribe((list) => {
      this.favoritos = list;
    });
  }

  removerFavorito(pokemon: any) {
    this.favoritosService.remover(pokemon.id);
  }
}
