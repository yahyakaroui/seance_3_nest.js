import { Controller, Get, Post, Put, Body } from '@nestjs/common';
import { AudioService } from './audio.service';

@Controller('audio')
export class AudioController {
  constructor(private readonly audioService: AudioService) {}

  @Post('jouer')
  jouer(@Body() body: { chanson?: string }) {
    const chanson = body.chanson || 'Radio Véhicule par défaut';
    return {
      message: this.audioService.jouerMusique(chanson),
      statut: this.audioService.obtenirStatutAudio(),
      timestamp: new Date().toISOString(),
    };
  }

  @Post('arreter')
  arreter() {
    return {
      message: this.audioService.arreterMusique(),
      statut: this.audioService.obtenirStatutAudio(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('statut')
  statut() {
    return {
      statut: this.audioService.obtenirStatutAudio(),
      enCours: this.audioService.estMusiqueEnCours(),
      timestamp: new Date().toISOString(),
    };
  }

  @Put('volume')
  volume(@Body() body: { niveau: number }) {
    return {
      message: this.audioService.reglerVolume(body.niveau),
      niveauVolume: body.niveau,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('consommation')
  consommation() {
    return {
      composant: 'Système Audio',
      consommationEstimee: '15%',
      actif: this.audioService.estMusiqueEnCours(),
      recommandation: this.audioService.estMusiqueEnCours()
        ? 'Audio actif - Consommation en cours'
        : 'Audio inactif - Aucune consommation',
      timestamp: new Date().toISOString(),
    };
  }
}
