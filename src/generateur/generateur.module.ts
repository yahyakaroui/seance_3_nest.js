import { Module } from '@nestjs/common';
import { GenerateurService } from './generateur.service';
import { GenerateurController } from './generateur.controller';
import { GenerateurRepository } from './generateur.repository';
import { MoteurModule } from '../moteur/moteur.module';

@Module({
  imports: [MoteurModule], // Import pour utiliser MoteurService
  providers: [
    GenerateurService, // ✅ Service enregistré
    GenerateurRepository, // ✅ Repository enregistré
  ],
  controllers: [GenerateurController],
  exports: [GenerateurService], // Export pour utilisation dans d'autres modules
})
export class GenerateurModule {}
