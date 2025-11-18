import { AudioService } from './audio.service';
export declare class AudioController {
    private readonly audioService;
    constructor(audioService: AudioService);
    jouer(body: {
        chanson?: string;
    }): {
        message: string;
        statut: string;
        timestamp: string;
    };
    arreter(): {
        message: string;
        statut: string;
        timestamp: string;
    };
    statut(): {
        statut: string;
        enCours: boolean;
        timestamp: string;
    };
    volume(body: {
        niveau: number;
    }): {
        message: string;
        niveauVolume: number;
        timestamp: string;
    };
    consommation(): {
        composant: string;
        consommationEstimee: string;
        actif: boolean;
        recommandation: string;
        timestamp: string;
    };
}
