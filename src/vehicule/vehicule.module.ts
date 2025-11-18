import { Module } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';
import { VehiculeController } from './vehicule.controller';
import { VehiculeRepository } from './vehicule.repository';
import { MoteurModule } from '../moteur/moteur.module';
import { GenerateurModule } from '../generateur/generateur.module';
import { PhareModule } from '../phare/phare.module';
import { AudioModule } from '../audio/audio.module';

@Module({
  imports: [
    MoteurModule, // Import pour utiliser MoteurService
    GenerateurModule, // Import pour utiliser GenerateurService
    PhareModule, // Import pour utiliser PhareService
    AudioModule, // Import pour utiliser AudioService
  ],
  providers: [
    VehiculeService, // ✅ Service enregistré
    VehiculeRepository, // ✅ Repository enregistré
  ],
  controllers: [VehiculeController],
  // Pas besoin d'exporter car c'est le module principal
})
export class VehiculeModule {}
