  // import { NextResponse } from 'next/server';
  // import { AccessToken, type AccessTokenOptions, type VideoGrant } from 'livekit-server-sdk';
  // import { RoomConfiguration } from '@livekit/protocol';

  // const API_KEY = process.env.LIVEKIT_API_KEY;
  // const API_SECRET = process.env.LIVEKIT_API_SECRET;
  // const LIVEKIT_URL = process.env.LIVEKIT_URL;

  // export const revalidate = 0;

  // export type ConnectionDetails = {
  //   serverUrl: string;
  //   roomName: string;
  //   participantName: string;
  //   participantToken: string;
  // };

  // export async function POST(req: Request) {
  //   try {
  //     if (!LIVEKIT_URL) throw new Error('LIVEKIT_URL is not defined');
  //     if (!API_KEY) throw new Error('LIVEKIT_API_KEY is not defined');
  //     if (!API_SECRET) throw new Error('LIVEKIT_API_SECRET is not defined');

  //     const agentName = 'neha-assistant';
  //     const roomName =  'Room_1_Last';

  // const participantName = 'user';
  // const participantIdentity = `voice_assistant_user_${Math.floor(Math.random()*10_000)}`;

  // const participantToken = await createParticipantToken(
  //   { identity: participantIdentity, name: participantName },
  //   roomName,
  //   agentName
  // );


  //     // Return connection details
  //     const data: ConnectionDetails = {
  //       serverUrl: LIVEKIT_URL,
  //       roomName,
  //       participantToken: participantToken,
  //       participantName,
  //     };
  //     const headers = new Headers({ 'Cache-Control': 'no-store', 'Content-Type': 'application/json' });
  //     return NextResponse.json(data, { headers });
  //   } catch (error) {
  //     console.error('token endpoint error', error);
  //     const msg = error instanceof Error ? error.message : 'unknown error';
  //     return new NextResponse(msg, { status: 500 });
  //   }
  // }

  // function createParticipantToken(userInfo: AccessTokenOptions, roomName: string, agentName?: string) {
  //   const at = new AccessToken(API_KEY!, API_SECRET!, { ...userInfo, ttl: '15m' });
  //   const grant: VideoGrant = { room: roomName, roomJoin: true, canPublish: true, canPublishData: true, canSubscribe: true };
  //   at.addGrant(grant);

  //   if (agentName) {
  //     at.roomConfig = new RoomConfiguration({ agents: [{ agentName }] });
  //   }

  //   return at.toJwt();
  // }
// import { NextResponse } from 'next/server';
// import { AccessToken, type AccessTokenOptions, type VideoGrant } from 'livekit-server-sdk';
// import { RoomConfiguration } from '@livekit/protocol';

// const API_KEY = process.env.LIVEKIT_API_KEY;
// const API_SECRET = process.env.LIVEKIT_API_SECRET;
// const LIVEKIT_URL = process.env.LIVEKIT_URL;

// export const revalidate = 0;

// export type ConnectionDetails = {
//   serverUrl: string;
//   roomName: string;
//   participantName: string;
//   participantToken: string;
// };

// export async function POST(req: Request) {
//   try {
//     if (!LIVEKIT_URL) throw new Error('LIVEKIT_URL is not defined');
//     if (!API_KEY) throw new Error('LIVEKIT_API_KEY is not defined');
//     if (!API_SECRET) throw new Error('LIVEKIT_API_SECRET is not defined');

//     // 🎯 ONLY generate token - do NOT create agents here
//     // Agent dispatch should be handled by the "Start Call" button click
//     // console.log('Generating participant token (no agent dispatch)...');

//     // const agentName = 'neha-assistant_1';
//     // const roomName = 'room_1_neha-assistant_1';
//     const response = await fetch('http://0.0.0.0:8001/start-next-agent', {
//   method: 'POST'
// });
// const connection_data = await response.json();
// const agentName = connection_data.agent_name || 'fallback-agent';
// const roomName = connection_data.room_name || 'fallback-room';
// console.log(`Agent: ${agentName}, Room: ${roomName}`);

// console.log(`Generating token for agent: ${agentName}, room: ${roomName}`);

//     const participantName = 'user';
//     const participantIdentity = `voice_assistant_user_${Math.floor(Math.random() * 10_000)}`;

//     const participantToken = await createParticipantToken(
//       { identity: participantIdentity, name: participantName },
//       roomName,
//       agentName
//     );

//     // Return connection details
//     const data: ConnectionDetails = {
//       serverUrl: LIVEKIT_URL,
//       roomName,
//       participantToken: participantToken,
//       participantName,
//     };
//     const headers = new Headers({
//       'Cache-Control': 'no-store',
//       'Content-Type': 'application/json',
//     });
//     return NextResponse.json(data, { headers });
//   } catch (error) {
//     console.error('token endpoint error', error);
//     const msg = error instanceof Error ? error.message : 'unknown error';
//     return new NextResponse(msg, { status: 500 });
//   }
// }

// function createParticipantToken(
//   userInfo: AccessTokenOptions,
//   roomName: string,
//   agentName?: string
// ) {
//   const at = new AccessToken(API_KEY!, API_SECRET!, { ...userInfo, ttl: '15m' });
//   const grant: VideoGrant = {
//     room: roomName,
//     roomJoin: true,
//     canPublish: true,
//     canPublishData: true,
//     canSubscribe: true,
//   };
//   at.addGrant(grant);

//   if (agentName) {
//     at.roomConfig = new RoomConfiguration({ agents: [{ agentName }] });
//   }

//   return at.toJwt();
// }
import { NextResponse } from 'next/server';
import { AccessToken, type AccessTokenOptions, type VideoGrant } from 'livekit-server-sdk';
import { RoomConfiguration } from '@livekit/protocol';
// import { setCurrentRoomName } from './global';
import fs from 'fs';
import path from 'path';
const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_URL = process.env.LIVEKIT_URL;

export const revalidate = 0;

export type ConnectionDetails = {
  serverUrl: string;
  roomName: string;
  participantName: string;
  participantToken: string;
};

// Poll backend indefinitely until agent and room are ready
async function waitForAgentRoom(delayMs = 1000) {
  while (true) {
    try {
      const response = await fetch('http://localhost:8001/start-next-agent', { method: 'POST' });

      if (!response.ok) {
        console.log(`Backend returned ${response.status}, retrying in ${delayMs}ms...`);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }

      let data: any;
      try {
        data = await response.json();
      } catch (err) {
        console.log('Backend did not return valid JSON, retrying...', err);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }

      if (data.agent_name && data.room_name) {
        return data;
      } else {
        console.log('Agent or Room not ready yet, waiting...');
      }
    } catch (err) {
      console.log('Error fetching agent/room, retrying...', err);
    }

    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }
}


export async function POST(req: Request) {
  try {
    if (!LIVEKIT_URL) throw new Error('LIVEKIT_URL is not defined');
    if (!API_KEY) throw new Error('LIVEKIT_API_KEY is not defined');
    if (!API_SECRET) throw new Error('LIVEKIT_API_SECRET is not defined');

    // Wait until backend provides a valid agent and room
    const connection_data = await waitForAgentRoom();

    const agentName = connection_data.agent_name;
    const roomName = connection_data.room_name;
    console.log(`Agent: ${agentName}, Room: ${roomName}`);
    console.log(`Generating token for agent: ${agentName}, room: ${roomName}`);

    const participantName = 'user';
    const participantIdentity = `voice_assistant_user_${Math.floor(Math.random() * 10_000)}`;

    const participantToken = await createParticipantToken(
      { identity: participantIdentity, name: participantName },
      roomName,
      agentName
    );
      // ------------------ Save token to txt file ------------------
   const filePath = path.join(process.cwd(), 'public', 'participant_token.txt');
fs.writeFileSync(filePath, roomName, { encoding: 'utf-8' });
    console.log(`✅ Participant token saved to ${filePath}`);

       const data: ConnectionDetails = {
      serverUrl: LIVEKIT_URL,
      roomName,
      participantToken: participantToken,
      participantName,
    };
    const headers = new Headers({
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json',
    });
    return NextResponse.json(data, { headers });
  } catch (error) {
    console.error('token endpoint error', error);
    const msg = error instanceof Error ? error.message : 'unknown error';
    return new NextResponse(msg, { status: 500 });
  }
}

function createParticipantToken(
  userInfo: AccessTokenOptions,
  roomName: string,
  agentName?: string
) {
  const at = new AccessToken(API_KEY!, API_SECRET!, { ...userInfo, ttl: '15m' });
  const grant: VideoGrant = {
    room: roomName,
    roomJoin: true,
    canPublish: true,
    canPublishData: true,
    canSubscribe: true,
  };
  at.addGrant(grant);

  if (agentName) {
    at.roomConfig = new RoomConfiguration({ agents: [{ agentName }] });
  }
 
  return at.toJwt();
}