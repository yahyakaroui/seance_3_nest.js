import { VehiculeService } from './vehicule.service';
export declare class VehiculeController {
    private readonly vehiculeService;
    constructor(vehiculeService: VehiculeService);
    demarrer(): {
        operations: string[];
        message: string;
        timestamp: string;
    };
    arreter(): {
        operations: string[];
        message: string;
        timestamp: string;
    };
    demarrerSansAudio(): {
        operations: string[];
        message: string;
        timestamp: string;
    };
    statut(): any;
    diagnostic(): any;
    operer(): {
        message: string;
        timestamp: string;
    };
    statutSimplifie(): {
        vehicule: any;
        moteur: any;
        energie: any;
        phares: any;
        audio: any;
        timestamp: string;
    };
}
