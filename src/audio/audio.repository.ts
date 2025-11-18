import { Injectable } from '@nestjs/common';

@Injectable()
export class AudioRepository {
  private isPlaying: boolean = false;
  private currentSong: string = '';

  playMusic(song: string): string {
    this.isPlaying = true;
    this.currentSong = song;
    return `Système audio: Lecture de "${song}"`;
  }

  stopMusic(): string {
    this.isPlaying = false;
    this.currentSong = '';
    return 'Système audio: Musique arrêtée';
  }

  getStatus(): string {
    return this.isPlaying
      ? `En cours de lecture: ${this.currentSong}`
      : 'Système audio inactif';
  }
}
