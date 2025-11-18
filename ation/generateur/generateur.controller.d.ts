import { GenerateurService } from './generateur.service';
export declare class GenerateurController {
    private readonly generateurService;
    constructor(generateurService: GenerateurService);
    generer(): {
        message: string;
        timestamp: string;
    };
    energie(): {
        niveauEnergie: number;
        unite: string;
        statut: string;
        timestamp: string;
    };
    disponibilite(): {
        peutAlimenterPhares: boolean;
        peutAlimenterAudio: boolean;
        niveauEnergie: number;
        critique: boolean;
        timestamp: string;
    };
    consommer(): {
        succes: boolean;
        message: string;
        nouveauNiveau: number;
        timestamp: string;
    };
}
