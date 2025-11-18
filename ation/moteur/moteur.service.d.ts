import { MoteurRepository } from './moteur.repository';
export declare class MoteurService {
    private readonly moteurRepository;
    constructor(moteurRepository: MoteurRepository);
    demarrerMoteur(): string;
    arreterMoteur(): string;
    obtenirStatut(): string;
    estEnMarche(): boolean;
    fournirEnergieAuGenerateur(): number;
}
