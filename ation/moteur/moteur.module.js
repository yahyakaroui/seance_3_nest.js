"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MoteurModule = void 0;
const common_1 = require("@nestjs/common");
const moteur_service_1 = require("./moteur.service");
const moteur_controller_1 = require("./moteur.controller");
const moteur_repository_1 = require("./moteur.repository");
let MoteurModule = class MoteurModule {
};
exports.MoteurModule = MoteurModule;
exports.MoteurModule = MoteurModule = __decorate([
    (0, common_1.Module)({
        providers: [
            moteur_service_1.MoteurService,
            moteur_repository_1.MoteurRepository,
        ],
        controllers: [moteur_controller_1.MoteurController],
        exports: [moteur_service_1.MoteurService],
    })
], MoteurModule);
//# sourceMappingURL=moteur.module.js.map