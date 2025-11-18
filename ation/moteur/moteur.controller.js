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
exports.MoteurController = void 0;
const common_1 = require("@nestjs/common");
const moteur_service_1 = require("./moteur.service");
let MoteurController = class MoteurController {
    moteurService;
    constructor(moteurService) {
        this.moteurService = moteurService;
    }
    demarrer() {
        return {
            message: this.moteurService.demarrerMoteur(),
            timestamp: new Date().toISOString(),
        };
    }
    arreter() {
        return {
            message: this.moteurService.arreterMoteur(),
            timestamp: new Date().toISOString(),
        };
    }
    statut() {
        return {
            statut: this.moteurService.obtenirStatut(),
            enMarche: this.moteurService.estEnMarche(),
            timestamp: new Date().toISOString(),
        };
    }
    energie() {
        return {
            energieFournie: this.moteurService.fournirEnergieAuGenerateur(),
            unite: '%',
            timestamp: new Date().toISOString(),
        };
    }
};
exports.MoteurController = MoteurController;
__decorate([
    (0, common_1.Post)('demarrer'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MoteurController.prototype, "demarrer", null);
__decorate([
    (0, common_1.Post)('arreter'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MoteurController.prototype, "arreter", null);
__decorate([
    (0, common_1.Get)('statut'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MoteurController.prototype, "statut", null);
__decorate([
    (0, common_1.Get)('energie'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MoteurController.prototype, "energie", null);
exports.MoteurController = MoteurController = __decorate([
    (0, common_1.Controller)('moteur'),
    __metadata("design:paramtypes", [moteur_service_1.MoteurService])
], MoteurController);
//# sourceMappingURL=moteur.controller.js.map