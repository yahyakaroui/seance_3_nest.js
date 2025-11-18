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
exports.PhareService = void 0;
const common_1 = require("@nestjs/common");
const phare_repository_1 = require("./phare.repository");
const generateur_service_1 = require("../generateur/generateur.service");
let PhareService = class PhareService {
    phareRepository;
    generateurService;
    constructor(phareRepository, generateurService) {
        this.phareRepository = phareRepository;
        this.generateurService = generateurService;
    }
    allumerPhares() {
        const consommationPhares = 20;
        if (!this.generateurService.peutAlimenter(consommationPhares)) {
            return "Impossible d'allumer les phares - énergie insuffisante";
        }
        this.generateurService.consommerEnergie(consommationPhares);
        return this.phareRepository.turnOn();
    }
    eteindrePhares() {
        return this.phareRepository.turnOff();
    }
    obtenirStatutPhares() {
        return this.phareRepository.getStatus();
    }
    sontPharesAllumes() {
        const statut = this.obtenirStatutPhares();
        return statut.includes('allumés');
    }
};
exports.PhareService = PhareService;
exports.PhareService = PhareService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [phare_repository_1.PhareRepository,
        generateur_service_1.GenerateurService])
], PhareService);
//# sourceMappingURL=phare.service.js.map