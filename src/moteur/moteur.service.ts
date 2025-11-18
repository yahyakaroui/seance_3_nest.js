import { Injectable } from '@nestjs/common';
import { MoteurRepository } from './moteur.repository';

@Injectable()
export class MoteurService {
  constructor(private readonly moteurRepository: MoteurRepository) {}

  demarrerMoteur(): string {
    return this.moteurRepository.start();
  }

  arreterMoteur(): string {
    return this.moteurRepository.stop();
  }

  obtenirStatut(): string {
    return this.moteurRepository.getStatus();
  }

  estEnMarche(): boolean {
    return this.moteurRepository.isMoteurRunning();
  }

  // Méthode pour fournir de l'énergie au générateur
  fournirEnergieAuGenerateur(): number {
    return this.estEnMarche() ? 100 : 0;
  }
}
