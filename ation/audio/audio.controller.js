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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioController = void 0;
const common_1 = require("@nestjs/common");
const audio_service_1 = require("./audio.service");
let AudioController = class AudioController {
    audioService;
    constructor(audioService) {
        this.audioService = audioService;
    }
    jouer(body) {
        const chanson = body.chanson || 'Radio Véhicule par défaut';
        return {
            message: this.audioService.jouerMusique(chanson),
            statut: this.audioService.obtenirStatutAudio(),
            timestamp: new Date().toISOString(),
        };
    }
    arreter() {
        return {
            message: this.audioService.arreterMusique(),
            statut: this.audioService.obtenirStatutAudio(),
            timestamp: new Date().toISOString(),
        };
    }
    statut() {
        return {
            statut: this.audioService.obtenirStatutAudio(),
            enCours: this.audioService.estMusiqueEnCours(),
            timestamp: new Date().toISOString(),
        };
    }
    volume(body) {
        return {
            message: this.audioService.reglerVolume(body.niveau),
            niveauVolume: body.niveau,
            timestamp: new Date().toISOString(),
        };
    }
    consommation() {
        return {
            composant: 'Système Audio',
            consommationEstimee: '15%',
            actif: this.audioService.estMusiqueEnCours(),
            recommandation: this.audioService.estMusiqueEnCours()
                ? 'Audio actif - Consommation en cours'
                : 'Audio inactif - Aucune consommation',
            timestamp: new Date().toISOString(),
        };
    }
};
exports.AudioController = AudioController;
__decorate([
    (0, common_1.Post)('jouer'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AudioController.prototype, "jouer", null);
__decorate([
    (0, common_1.Post)('arreter'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AudioController.prototype, "arreter", null);
__decorate([
    (0, common_1.Get)('statut'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AudioController.prototype, "statut", null);
__decorate([
    (0, common_1.Put)('volume'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AudioController.prototype, "volume", null);
__decorate([
    (0, common_1.Get)('consommation'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AudioController.prototype, "consommation", null);
exports.AudioController = AudioController = __decorate([
    (0, common_1.Controller)('audio'),
    __metadata("design:paramtypes", [audio_service_1.AudioService])
], AudioController);
//# sourceMappingURL=audio.controller.js.map