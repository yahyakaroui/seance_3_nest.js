import { Controller, Get, Post } from '@nestjs/common';
import { MoteurService } from './moteur.service';

@Controller('moteur')
export class MoteurController {
  constructor(private readonly moteurService: MoteurService) {}

  @Post('demarrer')
  demarrer() {
    return {
      message: this.moteurService.demarrerMoteur(),
      timestamp: new Date().toISOString(),
    };
  }

  @Post('arreter')
  arreter() {
    return {
      message: this.moteurService.arreterMoteur(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('statut')
  statut() {
    return {
      statut: this.moteurService.obtenirStatut(),
      enMarche: this.moteurService.estEnMarche(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('energie')
  energie() {
    return {
      energieFournie: this.moteurService.fournirEnergieAuGenerateur(),
      unite: '%',
      timestamp: new Date().toISOString(),
    };
  }
}
