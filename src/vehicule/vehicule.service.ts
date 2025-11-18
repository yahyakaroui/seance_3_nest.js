import { Injectable } from '@nestjs/common';
import { VehiculeRepository } from './vehicule.repository';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';

@Injectable()
export class VehiculeService {
  constructor(
    private readonly vehiculeRepository: VehiculeRepository,
    private readonly moteurService: MoteurService,
    private readonly generateurService: GenerateurService,
    private readonly phareService: PhareService,
    private readonly audioService: AudioService,
  ) {}

  demarrerVehicule(): string[] {
    const results: string[] = [];

    // 1. Démarrer le moteur
    results.push('🚗 Démarrage du véhicule...');
    results.push(this.moteurService.demarrerMoteur());

    // 2. Générer de l'électricité
    results.push('⚡ Activation du générateur...');
    results.push(this.generateurService.genererElectricite());

    // 3. Allumer les phares
    results.push('💡 Activation des phares...');
    results.push(this.phareService.allumerPhares());

    // 4. Démarrer la musique
    results.push('🎵 Démarrage du système audio...');
    results.push(this.audioService.jouerMusique('Radio Véhicule'));

    results.push('✅ Véhicule complètement opérationnel!');
    return results;
  }

  arreterVehicule(): string[] {
    const results: string[] = [];

    results.push('🚗 Arrêt du véhicule...');
    results.push(this.audioService.arreterMusique());
    results.push(this.phareService.eteindrePhares());
    results.push(this.moteurService.arreterMoteur());

    results.push('⏹️ Véhicule arrêté avec succès');
    return results;
  }

  obtenirStatutComplet(): any {
    return {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      vehicule: this.vehiculeRepository.getVehicleStatus(),
      systemes: {
        moteur: this.moteurService.obtenirStatut(),
        generateur: this.generateurService.obtenirStatutGenerateur(),
        phares: this.phareService.obtenirStatutPhares(),
        audio: this.audioService.obtenirStatutAudio(),
      },
      etat: {
        moteurActif: this.moteurService.estEnMarche(),
        energieDisponible: this.generateurService.obtenirNiveauEnergie(),
        pharesAllumes: this.phareService.sontPharesAllumes(),
        musiqueActive: this.audioService.estMusiqueEnCours(),
      },
      timestamp: new Date().toISOString(),
    };
  }

  operer(): string {
    return this.vehiculeRepository.operate();
  }

  // Méthode pour un démarrage partiel (sans audio)
  demarrerSansAudio(): string[] {
    const results: string[] = [];

    results.push('🚗 Démarrage partiel du véhicule (sans audio)...');
    results.push(this.moteurService.demarrerMoteur());
    results.push(this.generateurService.genererElectricite());
    results.push(this.phareService.allumerPhares());

    results.push('✅ Véhicule opérationnel (système audio désactivé)');
    return results;
  }

  // Diagnostic du véhicule
  diagnostic(): any {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const statut = this.obtenirStatutComplet();

    return {
      diagnostic: 'Rapport de diagnostic du véhicule',
      ...statut,
      recommendations: this.genererRecommendations(statut),
    };
  }

  private genererRecommendations(statut: any): string[] {
    const recommendations: string[] = [];

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (!statut.etat.moteurActif) {
      recommendations.push('❌ Démarrez le moteur pour activer les systèmes');
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (statut.etat.energieDisponible < 30) {
      recommendations.push(
        "⚠️  Niveau d'énergie faible - vérifiez le générateur",
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (!statut.etat.pharesAllumes && statut.etat.energieDisponible > 20) {
      recommendations.push('💡 Les phares peuvent être allumés');
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (!statut.etat.musiqueActive && statut.etat.energieDisponible > 15) {
      recommendations.push('🎵 Le système audio peut être activé');
    }

    if (recommendations.length === 0) {
      recommendations.push('✅ Tous les systèmes fonctionnent correctement');
    }

    return recommendations;
  }
}
