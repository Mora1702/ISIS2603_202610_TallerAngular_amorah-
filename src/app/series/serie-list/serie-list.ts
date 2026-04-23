import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Serie } from '../serie.model';
import { SerieService } from '../serie';

@Component({
  selector: 'app-serie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css'
})
export class SerieList implements OnInit {
  series: Serie[] = [];
  selectedSerie!: Serie;
  averageSeasons: number = 0;

  constructor(
    private serieService: SerieService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.serieService.getSeries().subscribe((data) => {
      this.series = data;
      if (this.series.length > 0) {
        this.selectedSerie = this.series[0];
      }
      this.calculateAverageSeasons();
      this.cdr.detectChanges();
    });
  }

  calculateAverageSeasons(): void {
    let totalSeasons = 0;

    for (let serie of this.series) {
      totalSeasons += serie.seasons;
    }

    this.averageSeasons = totalSeasons / this.series.length;
  }

  selectSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}