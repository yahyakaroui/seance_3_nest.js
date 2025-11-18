"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioRepository = void 0;
const common_1 = require("@nestjs/common");
let AudioRepository = class AudioRepository {
    isPlaying = false;
    currentSong = '';
    playMusic(song) {
        this.isPlaying = true;
        this.currentSong = song;
        return `Système audio: Lecture de "${song}"`;
    }
    stopMusic() {
        this.isPlaying = false;
        this.currentSong = '';
        return 'Système audio: Musique arrêtée';
    }
    getStatus() {
        return this.isPlaying
            ? `En cours de lecture: ${this.currentSong}`
            : 'Système audio inactif';
    }
};
exports.AudioRepository = AudioRepository;
exports.AudioRepository = AudioRepository = __decorate([
    (0, common_1.Injectable)()
], AudioRepository);
//# sourceMappingURL=audio.repository.js.map