import { Module } from '@nestjs/common';
import { AudioService } from './audio.service';
import { AudioController } from './audio.controller';
import { AudioRepository } from './audio.repository';
import { GenerateurModule } from '../generateur/generateur.module';

@Module({
  imports: [GenerateurModule], // Import pour utiliser GenerateurService
  providers: [
    AudioService, // ✅ Service enregistré
    AudioRepository, // ✅ Repository enregistré
  ],
  controllers: [AudioController],
  exports: [AudioService], // Export pour utilisation dans d'autres modules
})
export class AudioModule {}
