import { Injectable } from '@nestjs/common';
import { PhareRepository } from './phare.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class PhareService {
  constructor(
    private readonly phareRepository: PhareRepository,
    private readonly generateurService: GenerateurService,
  ) {}

  allumerPhares(): string {
    const consommationPhares = 20; // Les phares consomment 20% d'énergie

    if (!this.generateurService.peutAlimenter(consommationPhares)) {
      return "Impossible d'allumer les phares - énergie insuffisante";
    }

    // Consommer l'énergie
    this.generateurService.consommerEnergie(consommationPhares);
    return this.phareRepository.turnOn();
  }

  eteindrePhares(): string {
    return this.phareRepository.turnOff();
  }

  obtenirStatutPhares(): string {
    return this.phareRepository.getStatus();
  }

  // Vérifier si les phares sont allumés
  sontPharesAllumes(): boolean {
    const statut = this.obtenirStatutPhares();
    return statut.includes('allumés');
  }
}
