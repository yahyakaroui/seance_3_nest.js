"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhareModule = void 0;
const common_1 = require("@nestjs/common");
const phare_service_1 = require("./phare.service");
const phare_controller_1 = require("./phare.controller");
const phare_repository_1 = require("./phare.repository");
const generateur_module_1 = require("../generateur/generateur.module");
let PhareModule = class PhareModule {
};
exports.PhareModule = PhareModule;
exports.PhareModule = PhareModule = __decorate([
    (0, common_1.Module)({
        imports: [generateur_module_1.GenerateurModule],
        providers: [
            phare_service_1.PhareService,
            phare_repository_1.PhareRepository,
        ],
        controllers: [phare_controller_1.PhareController],
        exports: [phare_service_1.PhareService],
    })
], PhareModule);
//# sourceMappingURL=phare.module.js.map