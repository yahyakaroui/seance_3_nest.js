import { PhareService } from './phare.service';
export declare class PhareController {
    private readonly phareService;
    constructor(phareService: PhareService);
    allumer(): {
        message: string;
        statut: string;
        timestamp: string;
    };
    eteindre(): {
        message: string;
        statut: string;
        timestamp: string;
    };
    statut(): {
        statut: string;
        allumes: boolean;
        timestamp: string;
    };
    consommation(): {
        composant: string;
        consommationEstimee: string;
        allumes: boolean;
        recommandation: string;
        timestamp: string;
    };
}
