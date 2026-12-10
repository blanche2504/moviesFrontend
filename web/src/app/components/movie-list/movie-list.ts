import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { Movie } from '../../models/Movie';
import { StreamingChannel } from '../../models/StreamingChannel';
import { MovieItem } from './movie-item/movie-item';
import { MovieModal } from './movie-modal/movie-modal';
import { MovieApi } from './service/movie-api';

@Component({
  imports: [MovieItem, MovieModal],
  selector: 'app-movie-list',
  styleUrl: './movie-list.css',
  templateUrl: './movie-list.html',
})
export class MovieList implements OnInit, OnDestroy {
  movieList!: Movie[];
  channelList: StreamingChannel[] = [];
  private subscription: Subscription = new Subscription();

  constructor(
    private api: MovieApi,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.onGetMovieList();
    this.onGetChannelList();
  }

  onGetMovieList(): void {
    this.subscription.add(
      this.api.getMovieList().subscribe({
        next: (movieList: Movie[]): void => {
          this.movieList = movieList;
          this.cdr.markForCheck();
        },
        error: (e: HttpErrorResponse) => {
          throw Error(
            `Cannot connect to API: Error: ${e.status} - ${e.message}`
          );
        }
      })
    );
  }

  onGetChannelList(): void {
    this.subscription.add(
      this.api.getChannelList().subscribe({
        next: (channelList: StreamingChannel[]): void => {
          this.channelList = channelList;
          this.cdr.markForCheck();
        },
        error: (e: HttpErrorResponse) => {
          throw Error(
            `Cannot connect to API: Error: ${e.status} - ${e.message}`
          );
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  onDeleteMovie(movieId: number): void {
    this.subscription.add(
      this.api.deleteMovie(movieId).subscribe({
        error: (e: HttpErrorResponse) => {
          throw Error(
            `Cannot connect to API: Error: ${e.status} - ${e.message}`
          );
        },
        complete: () => {
          this.onGetMovieList();
        }
      })
    );
  }

  onAddMovie(movie: Movie) {
    this.subscription.add(
      this.api.addMovie(movie).subscribe({
        error: (e: HttpErrorResponse) => {
          console.log(e);
        },
        complete: (): void => {
          this.onGetMovieList();
        }
      })
    );
  }
}
