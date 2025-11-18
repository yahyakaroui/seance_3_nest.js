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
exports.GenerateurController = void 0;
const common_1 = require("@nestjs/common");
const generateur_service_1 = require("./generateur.service");
let GenerateurController = class GenerateurController {
    generateurService;
    constructor(generateurService) {
        this.generateurService = generateurService;
    }
    generer() {
        return {
            message: this.generateurService.genererElectricite(),
            timestamp: new Date().toISOString(),
        };
    }
    energie() {
        return {
            niveauEnergie: this.generateurService.obtenirNiveauEnergie(),
            unite: '%',
            statut: this.generateurService.obtenirStatutGenerateur(),
            timestamp: new Date().toISOString(),
        };
    }
    disponibilite() {
        const niveauEnergie = this.generateurService.obtenirNiveauEnergie();
        return {
            peutAlimenterPhares: this.generateurService.peutAlimenter(20),
            peutAlimenterAudio: this.generateurService.peutAlimenter(15),
            niveauEnergie,
            critique: niveauEnergie < 30,
            timestamp: new Date().toISOString(),
        };
    }
    consommer() {
        const consommation = 10;
        const succes = this.generateurService.consommerEnergie(consommation);
        return {
            succes,
            message: succes
                ? `Énergie consommée: ${consommation}%`
                : 'Énergie insuffisante',
            nouveauNiveau: this.generateurService.obtenirNiveauEnergie(),
            timestamp: new Date().toISOString(),
        };
    }
};
exports.GenerateurController = GenerateurController;
__decorate([
    (0, common_1.Post)('generer'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GenerateurController.prototype, "generer", null);
__decorate([
    (0, common_1.Get)('energie'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GenerateurController.prototype, "energie", null);
__decorate([
    (0, common_1.Get)('disponible'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GenerateurController.prototype, "disponibilite", null);
__decorate([
    (0, common_1.Put)('consommer'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], GenerateurController.prototype, "consommer", null);
exports.GenerateurController = GenerateurController = __decorate([
    (0, common_1.Controller)('generateur'),
    __metadata("design:paramtypes", [generateur_service_1.GenerateurService])
], GenerateurController);
//# sourceMappingURL=generateur.controller.js.map