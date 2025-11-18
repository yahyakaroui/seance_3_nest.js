"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateurRepository = void 0;
const common_1 = require("@nestjs/common");
let GenerateurRepository = class GenerateurRepository {
    powerLevel = 0;
    generatePower(moteurRunning) {
        if (!moteurRunning) {
            this.powerLevel = 0;
            return 'Générateur inactif - Moteur arrêté';
        }
        this.powerLevel = 100;
        return `Énergie générée: ${this.powerLevel}%`;
    }
    getPowerLevel() {
        return this.powerLevel;
    }
    consumePower(amount) {
        if (this.powerLevel >= amount) {
            this.powerLevel -= amount;
            return true;
        }
        return false;
    }
};
exports.GenerateurRepository = GenerateurRepository;
exports.GenerateurRepository = GenerateurRepository = __decorate([
    (0, common_1.Injectable)()
], GenerateurRepository);
//# sourceMappingURL=generateur.repository.js.map