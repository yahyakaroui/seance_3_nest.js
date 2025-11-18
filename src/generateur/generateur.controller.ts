import { Controller, Get, Post, Put } from '@nestjs/common';
import { GenerateurService } from './generateur.service';

@Controller('generateur')
export class GenerateurController {
  constructor(private readonly generateurService: GenerateurService) {}

  @Post('generer')
  generer() {
    return {
      message: this.generateurService.genererElectricite(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('energie')
  energie() {
    return {
      niveauEnergie: this.generateurService.obtenirNiveauEnergie(),
      unite: '%',
      statut: this.generateurService.obtenirStatutGenerateur(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('disponible')
  disponibilite() {
    const niveauEnergie = this.generateurService.obtenirNiveauEnergie();
    return {
      peutAlimenterPhares: this.generateurService.peutAlimenter(20),
      peutAlimenterAudio: this.generateurService.peutAlimenter(15),
      niveauEnergie,
      critique: niveauEnergie < 30,
      timestamp: new Date().toISOString(),
    };
  }

  @Put('consommer')
  consommer() {
    const consommation = 10; // Simulation
    const succes = this.generateurService.consommerEnergie(consommation);
    return {
      succes,
      message: succes
        ? `Énergie consommée: ${consommation}%`
        : 'Énergie insuffisante',
      nouveauNiveau: this.generateurService.obtenirNiveauEnergie(),
      timestamp: new Date().toISOString(),
    };
  }
}
