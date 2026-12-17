import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonApp, IonHeader, IonToolbar, IonTitle, IonContent, IonSegment,
  IonSegmentButton, IonLabel, IonSearchbar, IonSelect, IonSelectOption,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonBadge, IonButton, IonSpinner, IonText
} from '@ionic/angular/standalone';
import { RickAndMortyService, Character, Episode, ApiPage } from './rick-and-morty.service';

type Section = 'characters' | 'episodes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, IonApp, IonHeader, IonToolbar, IonTitle, IonContent,
    IonSegment, IonSegmentButton, IonLabel, IonSearchbar, IonSelect,
    IonSelectOption, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle,
    IonCardContent, IonBadge, IonButton, IonSpinner, IonText
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  private api = inject(RickAndMortyService);
  section: Section = 'characters';
  characters: Character[] = [];
  episodes: Episode[] = [];
  characterName = '';
  characterStatus = '';
  episodeSearch = '';
  characterInfo: ApiPage<Character>['info'] | null = null;
  episodeInfo: ApiPage<Episode>['info'] | null = null;
  loading = false;
  loadingMore = false;
  error = '';
  private characterPage = 1;
  private episodePage = 1;

  ngOnInit(): void { this.loadCharacters(true); }

  switchSection(value: string | number | undefined): void {
    if (value !== 'characters' && value !== 'episodes') return;
    this.section = value;
    this.error = '';
    if (value === 'characters' && this.characters.length === 0) this.loadCharacters(true);
    if (value === 'episodes' && this.episodes.length === 0) this.loadEpisodes(true);
  }

  onCharacterName(value: string | null | undefined): void {
    this.characterName = value ?? '';
    this.loadCharacters(true);
  }

  onCharacterStatus(value: string | null | undefined): void {
    this.characterStatus = value ?? '';
    this.loadCharacters(true);
  }

  onEpisodeSearch(value: string | null | undefined): void {
    this.episodeSearch = value ?? '';
    this.loadEpisodes(true);
  }

  loadCharacters(reset: boolean): void {
    if (this.loading || this.loadingMore) return;
    if (reset) { this.characterPage = 1; this.characters = []; this.characterInfo = null; }
    this.loading = reset;
    this.loadingMore = !reset;
    this.error = '';
    this.api.getCharacters(this.characterPage, this.characterName.trim(), this.characterStatus)
      .subscribe({
        next: (page) => {
          this.characters = reset ? page.results : [...this.characters, ...page.results];
          this.characterInfo = page.info;
          this.characterPage += 1;
          this.loading = false;
          this.loadingMore = false;
        },
        error: (err: Error) => {
          this.error = err.message;
          this.loading = false;
          this.loadingMore = false;
        }
      });
  }

  loadEpisodes(reset: boolean): void {
    if (this.loading || this.loadingMore) return;
    if (reset) { this.episodePage = 1; this.episodes = []; this.episodeInfo = null; }
    this.loading = reset;
    this.loadingMore = !reset;
    this.error = '';
    this.api.getEpisodes(this.episodePage, this.episodeSearch.trim())
      .subscribe({
        next: (page) => {
          this.episodes = reset ? page.results : [...this.episodes, ...page.results];
          this.episodeInfo = page.info;
          this.episodePage += 1;
          this.loading = false;
          this.loadingMore = false;
        },
        error: (err: Error) => {
          this.error = err.message;
          this.loading = false;
          this.loadingMore = false;
        }
      });
  }

  get hasMore(): boolean {
    return this.section === 'characters'
      ? Boolean(this.characterInfo?.next)
      : Boolean(this.episodeInfo?.next);
  }

  loadMore(): void {
    if (this.section === 'characters') this.loadCharacters(false);
    else this.loadEpisodes(false);
  }

  season(code: string): string {
    const match = /^S(\d+)E(\d+)$/i.exec(code);
    return match ? `Temporada ${Number(match[1])} • Episódio ${Number(match[2])}` : code;
  }

  retry(): void {
    if (this.section === 'characters') this.loadCharacters(true);
    else this.loadEpisodes(true);
  }

  trackById(_index: number, item: Character | Episode): number { return item.id; }
}
