import { AudioRepository } from './audio.repository';
import { GenerateurService } from '../generateur/generateur.service';
export declare class AudioService {
    private readonly audioRepository;
    private readonly generateurService;
    constructor(audioRepository: AudioRepository, generateurService: GenerateurService);
    jouerMusique(chanson: string): string;
    arreterMusique(): string;
    obtenirStatutAudio(): string;
    estMusiqueEnCours(): boolean;
    reglerVolume(niveau: number): string;
}
