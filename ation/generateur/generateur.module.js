"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenerateurModule = void 0;
const common_1 = require("@nestjs/common");
const generateur_service_1 = require("./generateur.service");
const generateur_controller_1 = require("./generateur.controller");
const generateur_repository_1 = require("./generateur.repository");
const moteur_module_1 = require("../moteur/moteur.module");
let GenerateurModule = class GenerateurModule {
};
exports.GenerateurModule = GenerateurModule;
exports.GenerateurModule = GenerateurModule = __decorate([
    (0, common_1.Module)({
        imports: [moteur_module_1.MoteurModule],
        providers: [
            generateur_service_1.GenerateurService,
            generateur_repository_1.GenerateurRepository,
        ],
        controllers: [generateur_controller_1.GenerateurController],
        exports: [generateur_service_1.GenerateurService],
    })
], GenerateurModule);
//# sourceMappingURL=generateur.module.js.map