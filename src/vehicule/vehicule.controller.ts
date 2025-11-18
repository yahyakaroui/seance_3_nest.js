import { Controller, Get, Post } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';

@Controller('vehicule')
export class VehiculeController {
  constructor(private readonly vehiculeService: VehiculeService) {}

  @Post('demarrer')
  demarrer() {
    return {
      operations: this.vehiculeService.demarrerVehicule(),
      message: 'Véhicule démarré avec succès',
      timestamp: new Date().toISOString(),
    };
  }

  @Post('arreter')
  arreter() {
    return {
      operations: this.vehiculeService.arreterVehicule(),
      message: 'Véhicule arrêté avec succès',
      timestamp: new Date().toISOString(),
    };
  }

  @Post('demarrer-sans-audio')
  demarrerSansAudio() {
    return {
      operations: this.vehiculeService.demarrerSansAudio(),
      message: 'Véhicule démarré sans système audio',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('statut')
  statut() {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return this.vehiculeService.obtenirStatutComplet();
  }

  @Get('diagnostic')
  diagnostic() {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return this.vehiculeService.diagnostic();
  }

  @Get('operer')
  operer() {
    return {
      message: this.vehiculeService.operer(),
      timestamp: new Date().toISOString(),
    };
  }

  @Get('statut-simplifie')
  statutSimplifie() {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const statutComplet = this.vehiculeService.obtenirStatutComplet();
    return {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      vehicule: statutComplet.vehicule.message,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      moteur: statutComplet.systemes.moteur,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      energie: statutComplet.systemes.generateur,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      phares: statutComplet.systemes.phares,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
      audio: statutComplet.systemes.audio,
      timestamp: new Date().toISOString(),
    };
  }
}
