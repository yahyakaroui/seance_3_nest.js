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
exports.VehiculeController = void 0;
const common_1 = require("@nestjs/common");
const vehicule_service_1 = require("./vehicule.service");
let VehiculeController = class VehiculeController {
    vehiculeService;
    constructor(vehiculeService) {
        this.vehiculeService = vehiculeService;
    }
    demarrer() {
        return {
            operations: this.vehiculeService.demarrerVehicule(),
            message: 'Véhicule démarré avec succès',
            timestamp: new Date().toISOString(),
        };
    }
    arreter() {
        return {
            operations: this.vehiculeService.arreterVehicule(),
            message: 'Véhicule arrêté avec succès',
            timestamp: new Date().toISOString(),
        };
    }
    demarrerSansAudio() {
        return {
            operations: this.vehiculeService.demarrerSansAudio(),
            message: 'Véhicule démarré sans système audio',
            timestamp: new Date().toISOString(),
        };
    }
    statut() {
        return this.vehiculeService.obtenirStatutComplet();
    }
    diagnostic() {
        return this.vehiculeService.diagnostic();
    }
    operer() {
        return {
            message: this.vehiculeService.operer(),
            timestamp: new Date().toISOString(),
        };
    }
    statutSimplifie() {
        const statutComplet = this.vehiculeService.obtenirStatutComplet();
        return {
            vehicule: statutComplet.vehicule.message,
            moteur: statutComplet.systemes.moteur,
            energie: statutComplet.systemes.generateur,
            phares: statutComplet.systemes.phares,
            audio: statutComplet.systemes.audio,
            timestamp: new Date().toISOString(),
        };
    }
};
exports.VehiculeController = VehiculeController;
__decorate([
    (0, common_1.Post)('demarrer'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiculeController.prototype, "demarrer", null);
__decorate([
    (0, common_1.Post)('arreter'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiculeController.prototype, "arreter", null);
__decorate([
    (0, common_1.Post)('demarrer-sans-audio'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiculeController.prototype, "demarrerSansAudio", null);
__decorate([
    (0, common_1.Get)('statut'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiculeController.prototype, "statut", null);
__decorate([
    (0, common_1.Get)('diagnostic'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiculeController.prototype, "diagnostic", null);
__decorate([
    (0, common_1.Get)('operer'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiculeController.prototype, "operer", null);
__decorate([
    (0, common_1.Get)('statut-simplifie'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VehiculeController.prototype, "statutSimplifie", null);
exports.VehiculeController = VehiculeController = __decorate([
    (0, common_1.Controller)('vehicule'),
    __metadata("design:paramtypes", [vehicule_service_1.VehiculeService])
], VehiculeController);
//# sourceMappingURL=vehicule.controller.js.map