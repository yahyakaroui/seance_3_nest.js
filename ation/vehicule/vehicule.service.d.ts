import { VehiculeRepository } from './vehicule.repository';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';
export declare class VehiculeService {
    private readonly vehiculeRepository;
    private readonly moteurService;
    private readonly generateurService;
    private readonly phareService;
    private readonly audioService;
    constructor(vehiculeRepository: VehiculeRepository, moteurService: MoteurService, generateurService: GenerateurService, phareService: PhareService, audioService: AudioService);
    demarrerVehicule(): string[];
    arreterVehicule(): string[];
    obtenirStatutComplet(): any;
    operer(): string;
    demarrerSansAudio(): string[];
    diagnostic(): any;
    private genererRecommendations;
}
