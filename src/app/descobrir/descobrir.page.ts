import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PokemonService } from '../services/pokemon.service';
import { FavoritosService } from '../services/favoritos.service';

@Component({
  selector: 'app-descobrir',
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule],
  templateUrl: './descobrir.page.html',
  styleUrls: ['./descobrir.page.scss'],
})
export class DescobrirPage implements OnInit {
  pokemons: any[] = [];

  constructor(
    private pokemonService: PokemonService,
    private favoritosService: FavoritosService
  ) {}

  salvarFavorito(pokemon: any) {
    this.favoritosService.adicionar(pokemon);
  }

  ngOnInit() {
    this.loadPokemons();
  }

  loadPokemons() {
    this.pokemonService.getPokemons(20, 0).subscribe((response) => {
      const results = response.results;

      for (let poke of results) {
        this.pokemonService
          .getPokemonDetails(poke.name)
          .subscribe((details) => {
            this.pokemons.push(details);
          });
      }
    });
  }
}
