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
exports.MoteurService = void 0;
const common_1 = require("@nestjs/common");
const moteur_repository_1 = require("./moteur.repository");
let MoteurService = class MoteurService {
    moteurRepository;
    constructor(moteurRepository) {
        this.moteurRepository = moteurRepository;
    }
    demarrerMoteur() {
        return this.moteurRepository.start();
    }
    arreterMoteur() {
        return this.moteurRepository.stop();
    }
    obtenirStatut() {
        return this.moteurRepository.getStatus();
    }
    estEnMarche() {
        return this.moteurRepository.isMoteurRunning();
    }
    fournirEnergieAuGenerateur() {
        return this.estEnMarche() ? 100 : 0;
    }
};
exports.MoteurService = MoteurService;
exports.MoteurService = MoteurService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [moteur_repository_1.MoteurRepository])
], MoteurService);
//# sourceMappingURL=moteur.service.js.map