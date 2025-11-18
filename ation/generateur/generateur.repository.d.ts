export declare class GenerateurRepository {
    private powerLevel;
    generatePower(moteurRunning: boolean): string;
    getPowerLevel(): number;
    consumePower(amount: number): boolean;
}
