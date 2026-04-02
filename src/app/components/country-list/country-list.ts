import { Component, OnInit } from '@angular/core';
import { CountryService } from '../../services/country';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-country-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './country-list.html',
  styleUrl: './country-list.css'
})
export class CountryList implements OnInit {

  countries: any[] = [];
  filtered: any[] = [];
  searchText = '';

 
  favorites: any[] = [];

  constructor(private countryService: CountryService) {}

  ngOnInit() {
    this.loadCountries();

    
    const fav = localStorage.getItem('favorites');
    if (fav) {
      this.favorites = JSON.parse(fav);
    }
  }

  loadCountries() {
    this.countryService.getCountries().subscribe(data => {
      this.countries = data;
      this.filtered = data;


      setTimeout(() => this.search(), 0);
    });
  }

  search() {
    this.filtered = this.countries.filter(c =>
      c.name.common.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }


  toggleFavorite(country: any) {
    const index = this.favorites.findIndex(
      c => c.name.common === country.name.common
    );

    if (index > -1) {
      this.favorites.splice(index, 1); 
    } else {
      this.favorites.push(country); 
    }

    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }


  isFavorite(country: any): boolean {
    return this.favorites.some(
      c => c.name.common === country.name.common
    );
  }
}