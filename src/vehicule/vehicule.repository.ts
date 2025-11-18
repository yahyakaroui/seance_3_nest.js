import { Injectable } from '@nestjs/common';

@Injectable()
export class VehiculeRepository {
  operate(): string {
    return 'Véhicule opérationnel - Tous les systèmes fonctionnent';
  }

  getVehicleStatus(): any {
    return {
      message: 'Statut complet du véhicule',
      timestamp: new Date().toISOString(),
    };
  }
}
