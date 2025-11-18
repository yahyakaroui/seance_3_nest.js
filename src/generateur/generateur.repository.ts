import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateurRepository {
  private powerLevel: number = 0;

  generatePower(moteurRunning: boolean): string {
    if (!moteurRunning) {
      this.powerLevel = 0;
      return 'Générateur inactif - Moteur arrêté';
    }

    this.powerLevel = 100;
    return `Énergie générée: ${this.powerLevel}%`;
  }

  getPowerLevel(): number {
    return this.powerLevel;
  }

  consumePower(amount: number): boolean {
    if (this.powerLevel >= amount) {
      this.powerLevel -= amount;
      return true;
    }
    return false;
  }
}
