import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
  private isRunning: boolean = false;

  start(): string {
    this.isRunning = true;
    return 'Moteur démarré avec succès';
  }

  stop(): string {
    this.isRunning = false;
    return 'Moteur arrêté';
  }

  getStatus(): string {
    return this.isRunning ? 'Moteur en marche' : 'Moteur arrêté';
  }

  isMoteurRunning(): boolean {
    return this.isRunning;
  }
}
