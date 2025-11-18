import { Controller, Get, Post } from '@nestjs/common';
import { PhareService } from './phare.service';

@Controller('phare')
export class PhareController {
  constructor(private readonly phareService: PhareService) {}

  @Post('allumer')
  allumer() {
    return {
      message: this.phareService.allumerPhares(),
      statut: this.phareService.obtenirStatutPhares(),
      timestamp: new Date().toISOString(),
    };
  }

  @Post('eteindre')
  eteindre() {
    return {
      message: this.phareService.eteindrePhares(),
      statut: this.phareService.obtenirStatutPhares(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('statut')
  statut() {
    return {
      statut: this.phareService.obtenirStatutPhares(),
      allumes: this.phareService.sontPharesAllumes(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('consommation')
  consommation() {
    return {
      composant: 'Phares',
      consommationEstimee: '20%',
      allumes: this.phareService.sontPharesAllumes(),
      recommandation: this.phareService.sontPharesAllumes()
        ? 'Phares actifs - Consommation en cours'
        : 'Phares inactifs - Aucune consommation',
      timestamp: new Date().toISOString(),
    };
  }
}
