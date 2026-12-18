import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import {
  IonApp, IonHeader, IonToolbar, IonTitle, IonContent, IonSegment,
  IonSegmentButton, IonLabel, IonSearchbar, IonSelect, IonSelectOption,
  IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent,
  IonBadge, IonButton, IonSpinner, IonText
} from '@ionic/angular/standalone';
import { RickAndMortyService, Character, Episode, ApiPage } from './rick-and-morty.service';

type Section = 'characters' | 'episodes';

interface ListState {
  loading: boolean;
  loadingMore: boolean;
  error: string;
}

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
export class AppComponent implements OnInit, OnDestroy {
  private api = inject(RickAndMortyService);
  section: Section = 'characters';
  characters: Character[] = [];
  episodes: Episode[] = [];
  characterName = '';
  characterStatus = '';
  episodeSearch = '';
  characterInfo: ApiPage<Character>['info'] | null = null;
  episodeInfo: ApiPage<Episode>['info'] | null = null;

  // Estado independente por aba: carregar uma não bloqueia nem contamina a outra.
  private charState: ListState = { loading: false, loadingMore: false, error: '' };
  private epState: ListState = { loading: false, loadingMore: false, error: '' };
  private charSub?: Subscription;
  private epSub?: Subscription;
  private characterPage = 1;
  private episodePage = 1;

  get state(): ListState { return this.section === 'characters' ? this.charState : this.epState; }
  get loading(): boolean { return this.state.loading; }
  get loadingMore(): boolean { return this.state.loadingMore; }
  get error(): string { return this.state.error; }

  ngOnInit(): void { this.loadCharacters(true); }

  ngOnDestroy(): void {
    this.charSub?.unsubscribe();
    this.epSub?.unsubscribe();
  }

  switchSection(value: string | number | undefined): void {
    if (value !== 'characters' && value !== 'episodes') return;
    this.section = value;
    if (value === 'characters' && !this.charState.loading && this.characters.length === 0 && !this.charState.error) this.loadCharacters(true);
    if (value === 'episodes' && !this.epState.loading && this.episodes.length === 0 && !this.epState.error) this.loadEpisodes(true);
  }

  onCharacterName(value: string | null | undefined): void {
    const name = value ?? '';
    if (name === this.characterName) return;
    this.characterName = name;
    this.loadCharacters(true);
  }

  onCharacterStatus(value: string | null | undefined): void {
    const status = value ?? '';
    if (status === this.characterStatus) return;
    this.characterStatus = status;
    this.loadCharacters(true);
  }

  onEpisodeSearch(value: string | null | undefined): void {
    const search = value ?? '';
    if (search === this.episodeSearch) return;
    this.episodeSearch = search;
    this.loadEpisodes(true);
  }

  loadCharacters(reset: boolean): void {
    const st = this.charState;
    if (!reset && (st.loading || st.loadingMore)) return;
    // Nova busca/filtro: cancela a requisição anterior em vez de ignorar o novo pedido.
    this.charSub?.unsubscribe();
    if (reset) { this.characterPage = 1; this.characters = []; this.characterInfo = null; }
    st.loading = reset;
    st.loadingMore = !reset;
    st.error = '';
    this.charSub = this.api.getCharacters(this.characterPage, this.characterName.trim(), this.characterStatus)
      .subscribe({
        next: (page) => {
          this.characters = reset ? page.results : [...this.characters, ...page.results];
          this.characterInfo = page.info;
          this.characterPage += 1;
          st.loading = false;
          st.loadingMore = false;
        },
        error: (err: Error) => {
          st.error = err.message;
          st.loading = false;
          st.loadingMore = false;
        }
      });
  }

  loadEpisodes(reset: boolean): void {
    const st = this.epState;
    if (!reset && (st.loading || st.loadingMore)) return;
    this.epSub?.unsubscribe();
    if (reset) { this.episodePage = 1; this.episodes = []; this.episodeInfo = null; }
    st.loading = reset;
    st.loadingMore = !reset;
    st.error = '';
    this.epSub = this.api.getEpisodes(this.episodePage, this.episodeSearch.trim())
      .subscribe({
        next: (page) => {
          this.episodes = reset ? page.results : [...this.episodes, ...page.results];
          this.episodeInfo = page.info;
          this.episodePage += 1;
          st.loading = false;
          st.loadingMore = false;
        },
        error: (err: Error) => {
          st.error = err.message;
          st.loading = false;
          st.loadingMore = false;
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
