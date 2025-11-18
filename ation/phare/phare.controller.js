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
exports.PhareController = void 0;
const common_1 = require("@nestjs/common");
const phare_service_1 = require("./phare.service");
let PhareController = class PhareController {
    phareService;
    constructor(phareService) {
        this.phareService = phareService;
    }
    allumer() {
        return {
            message: this.phareService.allumerPhares(),
            statut: this.phareService.obtenirStatutPhares(),
            timestamp: new Date().toISOString(),
        };
    }
    eteindre() {
        return {
            message: this.phareService.eteindrePhares(),
            statut: this.phareService.obtenirStatutPhares(),
            timestamp: new Date().toISOString(),
        };
    }
    statut() {
        return {
            statut: this.phareService.obtenirStatutPhares(),
            allumes: this.phareService.sontPharesAllumes(),
            timestamp: new Date().toISOString(),
        };
    }
    consommation() {
        return {
            composant: 'Phares',
            consommationEstimee: '20%',
            allumes: this.phareService.sontPharesAllumes(),
            recommandation: this.phareService.sontPharesAllumes()
                ? 'Phares actifs - Consommation en cours'
                : 'Phares inactifs - Aucune consommation',
            timestamp: new Date().toISOString(),
        };
    }
};
exports.PhareController = PhareController;
__decorate([
    (0, common_1.Post)('allumer'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PhareController.prototype, "allumer", null);
__decorate([
    (0, common_1.Post)('eteindre'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PhareController.prototype, "eteindre", null);
__decorate([
    (0, common_1.Get)('statut'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PhareController.prototype, "statut", null);
__decorate([
    (0, common_1.Get)('consommation'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PhareController.prototype, "consommation", null);
exports.PhareController = PhareController = __decorate([
    (0, common_1.Controller)('phare'),
    __metadata("design:paramtypes", [phare_service_1.PhareService])
], PhareController);
//# sourceMappingURL=phare.controller.js.map