import { MoteurService } from './moteur.service';
export declare class MoteurController {
    private readonly moteurService;
    constructor(moteurService: MoteurService);
    demarrer(): {
        message: string;
        timestamp: string;
    };
    arreter(): {
        message: string;
        timestamp: string;
    };
    statut(): {
        statut: string;
        enMarche: boolean;
        timestamp: string;
    };
    energie(): {
        energieFournie: number;
        unite: string;
        timestamp: string;
    };
}
