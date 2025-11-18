import { Module } from '@nestjs/common';
import { PhareService } from './phare.service';
import { PhareController } from './phare.controller';
import { PhareRepository } from './phare.repository';
import { GenerateurModule } from '../generateur/generateur.module';

@Module({
  imports: [GenerateurModule], // Import pour utiliser GenerateurService
  providers: [
    PhareService, // ✅ Service enregistré
    PhareRepository, // ✅ Repository enregistré
  ],
  controllers: [PhareController],
  exports: [PhareService], // Export pour utilisation dans d'autres modules
})
export class PhareModule {}
