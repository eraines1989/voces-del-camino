import { init, id } from '@instantdb/core';
import { INSTANT_DB_APP_ID } from './instant_db_config.js';

// Room presence carries live player position and shared quest progress.
// Proximity filtering happens client-side from this room state and chat payloads.
export function connect(onPeers, onChat, onEvent = () => {}) {
    const roomId = new URLSearchParams(window.location.search).get('room') || 'plaza-main';
    const myId = id();
    const name = 'Jugador' + Math.floor(Math.random() * 900 + 100);
    try {
        const db = init({ appId: INSTANT_DB_APP_ID });
        const room = db.joinRoom('game', roomId);
        let latestProgress = { completedQuests: [], completedQuestIds: [] };

        room.subscribePresence({}, data => {
            const peers = {};
            Object.entries(data.peers || {}).forEach(([peerId, raw]) => {
                const state = raw?.data || raw?.presence || raw || {};
                peers[peerId] = { ...state, id: state.id || peerId };
            });
            onPeers(peers);
        });

        room.subscribeTopic('chat', (event, peer) => {
            if (!event || event.senderId === myId) return;
            onChat({
                ...event,
                senderId: event.senderId || peer?.id || peer?.user?.id,
                name: event.name || peer?.name || 'Jugador'
            });
        });

        room.subscribeTopic('plaza-event', (event, peer) => {
            if (!event || event.senderId === myId) return;
            if (event.type === 'progressRequest') {
                room.publishTopic('plaza-event', {
                    type: 'progressSnapshot',
                    ...latestProgress,
                    senderId: myId,
                    playerName: name,
                    sentAt: Date.now()
                });
                return;
            }
            onEvent({ ...event, playerName: event.playerName || peer?.name || 'Un jugador' });
        });

        return {
            name,
            myId,
            publish: state => {
                latestProgress = {
                    completedQuests: Array.isArray(state.completedQuests) ? [...state.completedQuests] : [],
                    completedQuestIds: Array.isArray(state.completedQuestIds) ? [...state.completedQuestIds] : []
                };
                room.publishPresence({ id: myId, name, ...state });
            },
            requestProgress: () => room.publishTopic('plaza-event', {
                type: 'progressRequest', senderId: myId, playerName: name, sentAt: Date.now()
            }),
            chat: (text, pos) => {
                const message = { senderId: myId, name, text, pos, sentAt: Date.now() };
                room.publishTopic('chat', message);
                onChat(message, true);
            },
            completeQuest: (questIndex, questId) => room.publishTopic('plaza-event', {
                type: 'questComplete',
                questIndex,
                questId,
                senderId: myId,
                playerName: name,
                sentAt: Date.now()
            }),
            discoverWord: (wordId, pos) => room.publishTopic('plaza-event', {
                type: 'wordFound',
                wordId,
                pos,
                senderId: myId,
                playerName: name,
                sentAt: Date.now()
            })
        };
    } catch (error) {
        console.warn('Multiplayer unavailable', error);
        return {
            name,
            myId,
            publish() {},
            requestProgress() {},
            chat: (text, pos) => onChat({ senderId: myId, name, text, pos }, true),
            completeQuest() {},
            discoverWord() {}
        };
    }
}
