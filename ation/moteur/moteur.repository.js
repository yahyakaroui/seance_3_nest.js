"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoteurRepository = void 0;
const common_1 = require("@nestjs/common");
let MoteurRepository = class MoteurRepository {
    isRunning = false;
    start() {
        this.isRunning = true;
        return 'Moteur démarré avec succès';
    }
    stop() {
        this.isRunning = false;
        return 'Moteur arrêté';
    }
    getStatus() {
        return this.isRunning ? 'Moteur en marche' : 'Moteur arrêté';
    }
    isMoteurRunning() {
        return this.isRunning;
    }
};
exports.MoteurRepository = MoteurRepository;
exports.MoteurRepository = MoteurRepository = __decorate([
    (0, common_1.Injectable)()
], MoteurRepository);
//# sourceMappingURL=moteur.repository.js.map