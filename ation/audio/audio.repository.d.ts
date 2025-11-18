export declare class AudioRepository {
    private isPlaying;
    private currentSong;
    playMusic(song: string): string;
    stopMusic(): string;
    getStatus(): string;
}
