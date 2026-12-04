import { Room, RoomEvent, TokenSource, Track, RpcError } from 'livekit-client';

// Paste your Token server ID from LiveKit Cloud Project Settings
const TOKEN_SERVER_ID = 'jobsearchmonitor-2gr1ga';

const tokenSource = TokenSource.developmentTokenServer(TOKEN_SERVER_ID);

const audioContainer = document.getElementById('audio-container');
const connectBtn = document.getElementById('connect-btn');
const disconnectBtn = document.getElementById('disconnect-btn');

let room;

connectBtn.addEventListener('click', async () => {
    connectBtn.disabled = true;

    try {
        // Fetch serverUrl and participantToken without a backend
        const { serverUrl, participantToken } = await tokenSource.fetch({
            roomName: 'extension-audio-room',
            participantName: 'Chrome User',
            // Optional: uncomment if connecting to a named LiveKit Voice AI agent
            // agentName: 'my-agent',
        });

        room = new Room();

        // Play incoming audio tracks
        room.on(RoomEvent.TrackSubscribed, (track) => {
            if (track.kind === Track.Kind.Audio) {
                audioContainer.appendChild(track.attach());
            }
        });

        room.on(RoomEvent.TrackUnsubscribed, (track) => {
            track.detach().forEach((el) => el.remove());
        });

        await room.connect(serverUrl, participantToken);

        // Prompts only for microphone access
        await room.localParticipant.setMicrophoneEnabled(true);

        disconnectBtn.disabled = false;
    } catch (err) {
        console.error('Failed to connect to LiveKit:', err);
        connectBtn.disabled = false;
    }

    room.localParticipant.registerRpcMethod('greet', async (data) => {
        // const name = data?.name ?? 'Joe';

        console.log(`Received greet request with name.`);

        if (!data.payload) {
            // Throw RpcError to send a custom error code and message back to the caller
            throw new RpcError(1, 'Payload cannot be empty');
        }

        return `Hello, ${name}!`;
    });

});

disconnectBtn.addEventListener('click', async () => {
    if (room) {
        await room.disconnect();
        audioContainer.innerHTML = '';
        connectBtn.disabled = false;
        disconnectBtn.disabled = true;
    }
});