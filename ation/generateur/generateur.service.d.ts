import { GenerateurRepository } from './generateur.repository';
import { MoteurService } from '../moteur/moteur.service';
export declare class GenerateurService {
    private readonly generateurRepository;
    private readonly moteurService;
    constructor(generateurRepository: GenerateurRepository, moteurService: MoteurService);
    genererElectricite(): string;
    obtenirNiveauEnergie(): number;
    consommerEnergie(amount: number): boolean;
    obtenirStatutGenerateur(): string;
    peutAlimenter(consommation: number): boolean;
}
