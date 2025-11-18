"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehiculeService = void 0;
const common_1 = require("@nestjs/common");
const vehicule_repository_1 = require("./vehicule.repository");
const moteur_service_1 = require("../moteur/moteur.service");
const generateur_service_1 = require("../generateur/generateur.service");
const phare_service_1 = require("../phare/phare.service");
const audio_service_1 = require("../audio/audio.service");
let VehiculeService = class VehiculeService {
    vehiculeRepository;
    moteurService;
    generateurService;
    phareService;
    audioService;
    constructor(vehiculeRepository, moteurService, generateurService, phareService, audioService) {
        this.vehiculeRepository = vehiculeRepository;
        this.moteurService = moteurService;
        this.generateurService = generateurService;
        this.phareService = phareService;
        this.audioService = audioService;
    }
    demarrerVehicule() {
        const results = [];
        results.push('🚗 Démarrage du véhicule...');
        results.push(this.moteurService.demarrerMoteur());
        results.push('⚡ Activation du générateur...');
        results.push(this.generateurService.genererElectricite());
        results.push('💡 Activation des phares...');
        results.push(this.phareService.allumerPhares());
        results.push('🎵 Démarrage du système audio...');
        results.push(this.audioService.jouerMusique('Radio Véhicule'));
        results.push('✅ Véhicule complètement opérationnel!');
        return results;
    }
    arreterVehicule() {
        const results = [];
        results.push('🚗 Arrêt du véhicule...');
        results.push(this.audioService.arreterMusique());
        results.push(this.phareService.eteindrePhares());
        results.push(this.moteurService.arreterMoteur());
        results.push('⏹️ Véhicule arrêté avec succès');
        return results;
    }
    obtenirStatutComplet() {
        return {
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
    operer() {
        return this.vehiculeRepository.operate();
    }
    demarrerSansAudio() {
        const results = [];
        results.push('🚗 Démarrage partiel du véhicule (sans audio)...');
        results.push(this.moteurService.demarrerMoteur());
        results.push(this.generateurService.genererElectricite());
        results.push(this.phareService.allumerPhares());
        results.push('✅ Véhicule opérationnel (système audio désactivé)');
        return results;
    }
    diagnostic() {
        const statut = this.obtenirStatutComplet();
        return {
            diagnostic: 'Rapport de diagnostic du véhicule',
            ...statut,
            recommendations: this.genererRecommendations(statut),
        };
    }
    genererRecommendations(statut) {
        const recommendations = [];
        if (!statut.etat.moteurActif) {
            recommendations.push('❌ Démarrez le moteur pour activer les systèmes');
        }
        if (statut.etat.energieDisponible < 30) {
            recommendations.push("⚠️  Niveau d'énergie faible - vérifiez le générateur");
        }
        if (!statut.etat.pharesAllumes && statut.etat.energieDisponible > 20) {
            recommendations.push('💡 Les phares peuvent être allumés');
        }
        if (!statut.etat.musiqueActive && statut.etat.energieDisponible > 15) {
            recommendations.push('🎵 Le système audio peut être activé');
        }
        if (recommendations.length === 0) {
            recommendations.push('✅ Tous les systèmes fonctionnent correctement');
        }
        return recommendations;
    }
};
exports.VehiculeService = VehiculeService;
exports.VehiculeService = VehiculeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [vehicule_repository_1.VehiculeRepository,
        moteur_service_1.MoteurService,
        generateur_service_1.GenerateurService,
        phare_service_1.PhareService,
        audio_service_1.AudioService])
], VehiculeService);
//# sourceMappingURL=vehicule.service.js.map