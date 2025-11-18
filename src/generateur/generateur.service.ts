import { Injectable } from '@nestjs/common';
import { GenerateurRepository } from './generateur.repository';
import { MoteurService } from '../moteur/moteur.service';

@Injectable()
export class GenerateurService {
  constructor(
    private readonly generateurRepository: GenerateurRepository,
    private readonly moteurService: MoteurService,
  ) {}

  genererElectricite(): string {
    const moteurRunning = this.moteurService.estEnMarche();
    return this.generateurRepository.generatePower(moteurRunning);
  }

  obtenirNiveauEnergie(): number {
    return this.generateurRepository.getPowerLevel();
  }

  consommerEnergie(amount: number): boolean {
    return this.generateurRepository.consumePower(amount);
  }

  obtenirStatutGenerateur(): string {
    const niveauEnergie = this.obtenirNiveauEnergie();
    return `Générateur - Énergie disponible: ${niveauEnergie}%`;
  }

  // Vérifier si le générateur peut alimenter un composant
  peutAlimenter(consommation: number): boolean {
    return this.obtenirNiveauEnergie() >= consommation;
  }
}
