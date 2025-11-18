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
exports.AudioService = void 0;
const common_1 = require("@nestjs/common");
const audio_repository_1 = require("./audio.repository");
const generateur_service_1 = require("../generateur/generateur.service");
let AudioService = class AudioService {
    audioRepository;
    generateurService;
    constructor(audioRepository, generateurService) {
        this.audioRepository = audioRepository;
        this.generateurService = generateurService;
    }
    jouerMusique(chanson) {
        const consommationAudio = 15;
        if (!this.generateurService.peutAlimenter(consommationAudio)) {
            return 'Impossible de jouer de la musique - énergie insuffisante';
        }
        this.generateurService.consommerEnergie(consommationAudio);
        return this.audioRepository.playMusic(chanson);
    }
    arreterMusique() {
        return this.audioRepository.stopMusic();
    }
    obtenirStatutAudio() {
        return this.audioRepository.getStatus();
    }
    estMusiqueEnCours() {
        const statut = this.obtenirStatutAudio();
        return !statut.includes('inactif');
    }
    reglerVolume(niveau) {
        if (niveau < 0 || niveau > 100) {
            return 'Volume invalide. Doit être entre 0 et 100.';
        }
        return `Volume réglé à ${niveau}%`;
    }
};
exports.AudioService = AudioService;
exports.AudioService = AudioService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [audio_repository_1.AudioRepository,
        generateur_service_1.GenerateurService])
], AudioService);
//# sourceMappingURL=audio.service.js.map