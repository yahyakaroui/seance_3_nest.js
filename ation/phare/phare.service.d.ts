import { PhareRepository } from './phare.repository';
import { GenerateurService } from '../generateur/generateur.service';
export declare class PhareService {
    private readonly phareRepository;
    private readonly generateurService;
    constructor(phareRepository: PhareRepository, generateurService: GenerateurService);
    allumerPhares(): string;
    eteindrePhares(): string;
    obtenirStatutPhares(): string;
    sontPharesAllumes(): boolean;
}
