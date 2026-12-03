import { Room, RoomEvent, Track } from 'livekit-client';

const LIVEKIT_URL = 'wss://your-project.livekit.cloud';
const mediaContainer = document.getElementById('media-container');
const connectBtn = document.getElementById('connect-btn');
const disconnectBtn = document.getElementById('disconnect-btn');

let room;

connectBtn.addEventListener('click', async () => {
    // Fetch a short-lived participant token from your backend
    const token = await fetchTokenFromYourServer();

    room = new Room({
        adaptiveStream: true,
        dynacast: true,
    });

    // Render incoming audio and video tracks
    room.on(RoomEvent.TrackSubscribed, (track) => {
        if (track.kind === Track.Kind.Video || track.kind === Track.Kind.Audio) {
            mediaContainer.appendChild(track.attach());
        }
    });

    room.on(RoomEvent.TrackUnsubscribed, (track) => {
        track.detach().forEach((el) => el.remove());
    });

    await room.connect(LIVEKIT_URL, token);

    // Prompts for mic/camera permissions in the full tab
    await room.localParticipant.enableCameraAndMicrophone();

    connectBtn.disabled = true;
    disconnectBtn.disabled = false;
});

disconnectBtn.addEventListener('click', async () => {
    if (room) {
        await room.disconnect();
        mediaContainer.innerHTML = '';
        connectBtn.disabled = false;
        disconnectBtn.disabled = true;
    }
});
