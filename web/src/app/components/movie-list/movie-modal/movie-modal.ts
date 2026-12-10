import { Component, EventEmitter, InputSignal, Output, input } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { Movie } from '../../../models/Movie';
import { StreamingChannel } from '../../../models/StreamingChannel';

@Component({
  selector: 'app-movie-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './movie-modal.html',
  styleUrl: './movie-modal.css',
})
export class MovieModal {
  addMovieForm: FormGroup;
  channelList: InputSignal<StreamingChannel[]> = input.required<StreamingChannel[]>();

  @Output() addMovieEvent: EventEmitter<Movie> = new EventEmitter();

  constructor(private formBuilder: FormBuilder) {
    this.addMovieForm = this.formBuilder.group({
      title: [''],
      description: [''],
      director: [''],
      channel: [null],
    });
  }

  onSubmit(): void {
    const { title, description, director, channel } = this.addMovieForm.value;
    this.addMovieEvent.emit({
      title,
      description,
      director,
      channel: channel === null || channel === '' ? null : Number(channel),
    } as Movie);
  }
}
