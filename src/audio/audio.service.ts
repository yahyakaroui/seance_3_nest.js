import { Injectable } from '@nestjs/common';
import { AudioRepository } from './audio.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class AudioService {
  constructor(
    private readonly audioRepository: AudioRepository,
    private readonly generateurService: GenerateurService,
  ) {}

  jouerMusique(chanson: string): string {
    const consommationAudio = 15; // Le système audio consomme 15% d'énergie

    if (!this.generateurService.peutAlimenter(consommationAudio)) {
      return 'Impossible de jouer de la musique - énergie insuffisante';
    }

    // Consommer l'énergie
    this.generateurService.consommerEnergie(consommationAudio);
    return this.audioRepository.playMusic(chanson);
  }

  arreterMusique(): string {
    return this.audioRepository.stopMusic();
  }

  obtenirStatutAudio(): string {
    return this.audioRepository.getStatus();
  }

  // Vérifier si la musique est en cours de lecture
  estMusiqueEnCours(): boolean {
    const statut = this.obtenirStatutAudio();
    return !statut.includes('inactif');
  }

  // Changer le volume (méthode supplémentaire)
  reglerVolume(niveau: number): string {
    if (niveau < 0 || niveau > 100) {
      return 'Volume invalide. Doit être entre 0 et 100.';
    }
    return `Volume réglé à ${niveau}%`;
  }
}
