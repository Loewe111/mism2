type SpotifyDeviceType = "computer" | "tablet" | "smartphone" | "speaker" | "tv" | "avr" | "stb" | "audio_dongle" | "game_console" | "cast_video" | "cast_audio" | "automobile"

export interface SpotifyDevice {
    id: string | null;
    is_active: boolean;
    is_private_sesion: boolean;
    is_restricted: boolean;
    name: string;
    type: SpotifyDeviceType;
    volume_percent: number | null;
    supports_volume: boolean;
}