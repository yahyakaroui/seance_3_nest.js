import { Module } from '@nestjs/common';
import { MoteurService } from './moteur.service';
import { MoteurController } from './moteur.controller';
import { MoteurRepository } from './moteur.repository';

@Module({
  providers: [
    MoteurService, // ✅ Service enregistré
    MoteurRepository, // ✅ Repository enregistré
  ],
  controllers: [MoteurController],
  exports: [MoteurService], // Export pour utilisation dans d'autres modules
})
export class MoteurModule {}
