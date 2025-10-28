// // 'use client';

// // import { useEffect, useMemo, useState } from 'react';
// // import { Room, RoomEvent } from 'livekit-client';
// // import { motion } from 'motion/react';
// // import { RoomAudioRenderer, RoomContext, StartAudio } from '@livekit/components-react';
// // import { toastAlert } from '@/components/alert-toast';
// // import { SessionView } from '@/components/session-view';
// // import { Toaster } from '@/components/ui/sonner';
// // import { Welcome } from '@/components/welcome';
// // import useConnectionDetails from '@/hooks/useConnectionDetails';
// // import type { AppConfig } from '@/lib/types';

// // const MotionWelcome = motion.create(Welcome);
// // const MotionSessionView = motion.create(SessionView);

// // interface AppProps {
// //   appConfig: AppConfig;
// // }

// // export function App({ appConfig }: AppProps) {
// //   const room = useMemo(() => new Room(), []);
// //   const [sessionStarted, setSessionStarted] = useState(false);
// //   const { refreshConnectionDetails, existingOrRefreshConnectionDetails } =
// //     useConnectionDetails(appConfig);

// //   useEffect(() => {
// //     const onDisconnected = () => {
// //       setSessionStarted(false);
// //       refreshConnectionDetails();
// //     };
// //     const onMediaDevicesError = (error: Error) => {
// //       toastAlert({
// //         title: 'Encountered an error with your media devices',
// //         description: `${error.name}: ${error.message}`,
// //       });
// //     };
// //     room.on(RoomEvent.MediaDevicesError, onMediaDevicesError);
// //     room.on(RoomEvent.Disconnected, onDisconnected);
// //     return () => {
// //       room.off(RoomEvent.Disconnected, onDisconnected);
// //       room.off(RoomEvent.MediaDevicesError, onMediaDevicesError);
// //     };
// //   }, [room, refreshConnectionDetails]);

// //   useEffect(() => {
// //     let aborted = false;
// //     if (sessionStarted && room.state === 'disconnected') {
// //       Promise.all([
// //         room.localParticipant.setMicrophoneEnabled(true, undefined, {
// //           preConnectBuffer: appConfig.isPreConnectBufferEnabled,
// //         }),
// //         existingOrRefreshConnectionDetails().then((connectionDetails) =>
// //           room.connect(connectionDetails.serverUrl, connectionDetails.participantToken)
// //         ),
// //       ]).catch((error) => {
// //         if (aborted) {
// //           // Once the effect has cleaned up after itself, drop any errors
// //           //
// //           // These errors are likely caused by this effect rerunning rapidly,
// //           // resulting in a previous run `disconnect` running in parallel with
// //           // a current run `connect`
// //           return;
// //         }

// //         toastAlert({
// //           title: 'There was an error connecting to the agent',
// //           description: `${error.name}: ${error.message}`,
// //         });
// //       });
// //     }
// //     return () => {
// //       aborted = true;
// //       room.disconnect();
// //     };
// //   }, [room, sessionStarted, appConfig.isPreConnectBufferEnabled]);

// //   const { startButtonText } = appConfig;

// //   return (
// //     <main>
// //       <MotionWelcome
// //         key="welcome"
// //         startButtonText={startButtonText}
// //         onStartCall={() => setSessionStarted(true)}
// //         disabled={sessionStarted}
// //         initial={{ opacity: 1 }}
// //         animate={{ opacity: sessionStarted ? 0 : 1 }}
// //         transition={{ duration: 0.5, ease: 'linear', delay: sessionStarted ? 0 : 0.5 }}
// //       />

// //       <RoomContext.Provider value={room}>
// //         <RoomAudioRenderer />
// //         <StartAudio label="Start Audio" />
// //         {/* --- */}
// //         <MotionSessionView
// //           key="session-view"
// //           appConfig={appConfig}
// //           disabled={!sessionStarted}
// //           sessionStarted={sessionStarted}
// //           initial={{ opacity: 0 }}
// //           animate={{ opacity: sessionStarted ? 1 : 0 }}
// //           transition={{
// //             duration: 0.5,
// //             ease: 'linear',
// //             delay: sessionStarted ? 0.5 : 0,
// //           }}
// //         />
// //       </RoomContext.Provider>

// //       <Toaster />
// //     </main>
// //   );
// // }
// 'use client';

// import { useCallback, useEffect, useMemo, useState } from 'react';
// import { Room, RoomEvent } from 'livekit-client';
// import { motion } from 'motion/react';
// import { RoomAudioRenderer, RoomContext, StartAudio } from '@livekit/components-react';
// import { toastAlert } from '@/components/alert-toast';
// import { SessionView } from '@/components/session-view';
// import { Toaster } from '@/components/ui/sonner';
// import { Welcome } from '@/components/welcome';
// import type { AppConfig } from '@/lib/types';

// // Define connection details type
// type ConnectionDetails = {
//   serverUrl: string;
//   roomName: string;
//   participantName: string;
//   participantToken: string;
// };

// const MotionWelcome = motion.create(Welcome);
// const MotionSessionView = motion.create(SessionView);

// interface AppProps {
//   appConfig: AppConfig;
// }

// export function App({ appConfig }: AppProps) {
//   const room = useMemo(() => new Room(), []);
//   const [sessionStarted, setSessionStarted] = useState(false);
//   const [isStartingCall, setIsStartingCall] = useState(false);
//   const [connectionDetails, setConnectionDetails] = useState<ConnectionDetails | null>(null);

//   // Manual connection details fetcher - only called when needed
//   const fetchConnectionDetails = useCallback(async (): Promise<ConnectionDetails> => {
//     console.log('🎫 Fetching connection details (token generation)...');
//     const url = new URL('/api/connection-details', window.location.origin);

//     const response = await fetch(url.toString(), {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify({
//         room_config: appConfig.agentName
//           ? { agents: [{ agent_name: appConfig.agentName }] }
//           : undefined,
//       }),
//     });

//     if (!response.ok) {
//       throw new Error(`Failed to fetch connection details: ${response.status}`);
//     }

//     const data: ConnectionDetails = await response.json();
//     setConnectionDetails(data);
//     console.log('✅ Connection details fetched successfully');
//     return data;
//   }, [appConfig.agentName]);

//   // Handle Start Call button click
//   const handleStartCall = async () => {
//     if (isStartingCall) return; // Prevent multiple clicks

//     setIsStartingCall(true);
//      try {
//   console.log('🟢 Start Call button clicked - starting proper flow...');

//   // 1️⃣ Generate fresh connection details (token)
//   console.log('🎫 Generating connection token...');
//   await fetchConnectionDetails();

//   // 2️⃣ Always start a new agent dispatch for this session
//   console.log('🚀 Starting a new agent dispatch...');
//   const startResponse = await fetch('http://localhost:8001/start-dispatch', {
//     method: 'POST',
//   });
//   const startData = await startResponse.json();

//   if (!startData.success) {
//     throw new Error('Failed to start agent dispatch');
//   }

//   console.log('✅ Agent dispatch started successfully');

//   // 3️⃣ Wait a short while for the agent to initialize
//   console.log('⏱️ Waiting for agent to be ready...');
//   await new Promise((resolve) => setTimeout(resolve, 3000));

//   // 4️⃣ Verify that the new dispatch is active
//   const verifyResponse = await fetch('http://localhost:8001/check-agents');
//   const verifyStatus = await verifyResponse.json();
//   console.log(`🔍 Current active dispatches: ${verifyStatus.dispatches.join(', ')}`);

//   // Optional: make sure the newly created dispatch is present
//   if (!verifyStatus.dispatches.includes(startData.dispatch_id)) {
//     throw new Error('New agent dispatch is not active yet');
//   }

//   console.log('✅ Agent verified as ready');

//   // 5️⃣ Now connect to the room
//   console.log('🔗 Connecting to room...');
//   setSessionStarted(true);

// } catch (error) {
//   console.error('❌ Error starting call:', error);
//   toastAlert({
//     title: 'Failed to start call',
//     description: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
//   });
// } finally {
//   setIsStartingCall(false);
// }
//   };

//   //   try {
//   //     console.log('🟢 Start Call button clicked - starting proper flow...');

//   //     // 1️⃣ First, check if agents are already running
//   //     console.log('🔍 Checking for existing agents...');
//   //     const checkResponse = await fetch('http://localhost:8001/check-agents');
//   //     // const checkResponse = await fetch('https://voice-agent.projive.com/api/check-agents');
//   //     const agentStatus = await checkResponse.json();
//   //     console.log(
//   //       `Agent status: ${agentStatus.hasActiveAgents ? agentStatus.activeCount + ' active' : 'none'}`
//   //     );

//   //     // 2️⃣ Generate fresh connection details (token) BEFORE creating agents
//   //     console.log('🎫 Generating connection token...');
//   //     await fetchConnectionDetails();

//   //     // 3️⃣ Create agents only if needed
//   //     if (!agentStatus.hasActiveAgents) {
//   //       console.log('🚀 No active agents found, starting new agent dispatch...');

//   //       const startResponse = await fetch('http://localhost:8001/start-dispatch', {
//   //       // const startResponse = await fetch('https://voice-agent.projive.com/api/start-dispatch', {
//   //         method: 'POST',
//   //       });
//   //       const startData = await startResponse.json();

//   //       if (!startData.success) {
//   //         throw new Error('Failed to start agent dispatch');
//   //       }

//   //       console.log('✅ Agent dispatch started successfully');

//   //       // 4️⃣ Wait for agent to be ready (LiveKit docs suggest allowing time for agent initialization)
//   //       console.log('⏱️  Waiting for agent to be ready...');
//   //       await new Promise((resolve) => setTimeout(resolve, 3000)); // 3 second delay for new agents

//   //       // 5️⃣ Verify agent is actually ready
//   //       console.log('🔍 Verifying agent readiness...');
//   //       const verifyResponse = await fetch('http://localhost:8001/check-agents');
//   //       // const verifyResponse = await fetch('https://voice-agent.projive.com/api/check-agents');
//   //       const verifyStatus = await verifyResponse.json();
//   //       if (!verifyStatus.hasActiveAgents) {
//   //         throw new Error('Agent failed to initialize properly');
//   //       }
//   //       console.log('✅ Agent verified as ready');
//   //     } else {
//   //       console.log(`✅ Using existing agents: ${agentStatus.activeCount} active`);
//   //     }

//   //     // 6️⃣ Now start the session (this will connect to the room)
//   //     console.log('🔗 Connecting to room...');
//   //     setSessionStarted(true);
//   //   } catch (error) {
//   //     console.error('❌ Error starting call:', error);
//   //     toastAlert({
//   //       title: 'Failed to start call',
//   //       description: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
//   //     });
//   //   } finally {
//   //     setIsStartingCall(false);
//   //   }
//   // };

//   useEffect(() => {
//     const onDisconnected = () => {
//       setSessionStarted(false);
//       setConnectionDetails(null); // Clear connection details on disconnect
//     };
//     const onMediaDevicesError = (error: Error) => {
//       toastAlert({
//         title: 'Encountered an error with your media devices',
//         description: `${error.name}: ${error.message}`,
//       });
//     };
//     room.on(RoomEvent.MediaDevicesError, onMediaDevicesError);
//     room.on(RoomEvent.Disconnected, onDisconnected);
//     return () => {
//       room.off(RoomEvent.Disconnected, onDisconnected);
//       room.off(RoomEvent.MediaDevicesError, onMediaDevicesError);
//     };
//   }, [room]);

//   useEffect(() => {
//     let aborted = false;
//     if (sessionStarted && room.state === 'disconnected' && connectionDetails) {
//       Promise.all([
//         room.localParticipant.setMicrophoneEnabled(true, undefined, {
//           preConnectBuffer: appConfig.isPreConnectBufferEnabled,
//         }),
//         room.connect(connectionDetails.serverUrl, connectionDetails.participantToken),
//       ]).catch((error) => {
//         if (aborted) {
//           // Once the effect has cleaned up after itself, drop any errors
//           return;
//         }

//         toastAlert({
//           title: 'There was an error connecting to the agent',
//           description: `${error.name}: ${error.message}`,
//         });
//       });
//     }
//     return () => {
//       aborted = true;
//       room.disconnect();
//     };
//   }, [room, sessionStarted, connectionDetails, appConfig.isPreConnectBufferEnabled]);

//   const { startButtonText } = appConfig;

//   return (
//     <main>
//       <MotionWelcome
//         key="welcome"
//         startButtonText={isStartingCall ? 'Starting...' : startButtonText}
//         onStartCall={handleStartCall}
//         disabled={sessionStarted || isStartingCall}
//         initial={{ opacity: 1 }}
//         animate={{ opacity: sessionStarted ? 0 : 1 }}
//         transition={{ duration: 0.5, ease: 'linear', delay: sessionStarted ? 0 : 0.5 }}
//       />

//       <RoomContext.Provider value={room}>
//         <RoomAudioRenderer />
//         <StartAudio label="Start Audio" />
//         {/* --- */}
//         <MotionSessionView
//           key="session-view"
//           appConfig={appConfig}
//           disabled={!sessionStarted}
//           sessionStarted={sessionStarted}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: sessionStarted ? 1 : 0 }}
//           transition={{
//             duration: 0.5,
//             ease: 'linear',
//             delay: sessionStarted ? 0.5 : 0,
//           }}
//         />
//       </RoomContext.Provider>

//       <Toaster />
//     </main>
//   );
// }
'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Room, RoomEvent } from 'livekit-client';
import { motion } from 'motion/react';
import { RoomAudioRenderer, RoomContext, StartAudio } from '@livekit/components-react';
import { toastAlert } from '@/components/alert-toast';
import { SessionView } from '@/components/session-view';
import { Toaster } from '@/components/ui/sonner';
import { Welcome } from '@/components/welcome';
import type { AppConfig } from '@/lib/types';

// Define connection details type
type ConnectionDetails = {
  serverUrl: string;
  roomName: string;
  participantName: string;
  participantToken: string;
};

const MotionWelcome = motion.create(Welcome);
const MotionSessionView = motion.create(SessionView);

interface AppProps {
  appConfig: AppConfig;
}

export function App({ appConfig }: AppProps) {
  const room = useMemo(() => new Room(), []);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [isStartingCall, setIsStartingCall] = useState(false);
  const [connectionDetails, setConnectionDetails] = useState<ConnectionDetails | null>(null);

  // Manual connection details fetcher - only called when needed
  const fetchConnectionDetails = useCallback(async (): Promise<ConnectionDetails> => {
    console.log('🎫 Fetching connection details (token generation)...');
    const url = new URL('/api/connection-details', window.location.origin);

    const response = await fetch(url.toString(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        room_config: appConfig.agentName
          ? { agents: [{ agent_name: appConfig.agentName }] }
          : undefined,
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch connection details: ${response.status}`);
    }

    const data: ConnectionDetails = await response.json();
    setConnectionDetails(data);
    console.log('✅ Connection details fetched successfully');
    return data;
  }, [appConfig.agentName]);

  // Handle Start Call button click
  const handleStartCall = async () => {
    if (isStartingCall) return; // Prevent multiple clicks

    setIsStartingCall(true);
    try {
  console.log('🟢 Start Call button clicked - starting proper flow...');

  // 1️⃣ Generate fresh connection details (token)
  console.log('🎫 Generating connection token...');
  await fetchConnectionDetails();

  // 2️⃣ Always start a new agent dispatch for this session
  console.log('🚀 Starting a new agent dispatch...');
  const startResponse = await fetch('http://localhost:8001/start-dispatch', {
    method: 'POST',
  });
  const startData = await startResponse.json();

  if (!startData.success) {
    throw new Error('Failed to start agent dispatch');
  }

  console.log('✅ Agent dispatch started successfully');

  // 3️⃣ Wait a short while for the agent to initialize
  console.log('⏱️ Waiting for agent to be ready...');
  await new Promise((resolve) => setTimeout(resolve, 3000));

  // 4️⃣ Verify that the new dispatch is active
  const verifyResponse = await fetch('http://localhost:8001/check-agents');
  const verifyStatus = await verifyResponse.json();
  console.log(`🔍 Current active dispatches: ${verifyStatus.dispatches.join(', ')}`);

  // Optional: make sure the newly created dispatch is present
  if (!verifyStatus.dispatches.includes(startData.dispatch_id)) {
    throw new Error('New agent dispatch is not active yet');
  }

  console.log('✅ Agent verified as ready');

  // 5️⃣ Now connect to the room
  console.log('🔗 Connecting to room...');
  setSessionStarted(true);

} catch (error) {
  console.error('❌ Error starting call:', error);
  toastAlert({
    title: 'Failed to start call',
    description: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
  });
} finally {
  setIsStartingCall(false);
}
  };
  // const handleStartCall = async () => {
  //   if (isStartingCall) return; // Prevent multiple clicks

  //   setIsStartingCall(true);
  //   try {
  //     console.log('🟢 Start Call button clicked - starting proper flow...');

  //     // 1️⃣ First, check if agents are already running
  //     console.log('🔍 Checking for existing agents...');
  //     const checkResponse = await fetch('http://localhost:8001/check-agents');
  //     // const checkResponse = await fetch('https://voice-agent.projive.com/api/check-agents');
  //     const agentStatus = await checkResponse.json();
  //     console.log(
  //       `Agent status: ${agentStatus.hasActiveAgents ? agentStatus.activeCount + ' active' : 'none'}`
  //     );

  //     // 2️⃣ Generate fresh connection details (token) BEFORE creating agents
  //     console.log('🎫 Generating connection token...');
  //     await fetchConnectionDetails();

  //     // 3️⃣ Create agents only if needed
  //     if (!agentStatus.hasActiveAgents) {
  //       console.log('🚀 No active agents found, starting new agent dispatch...');

  //       const startResponse = await fetch('http://localhost:8001/start-dispatch', {
  //       // const startResponse = await fetch('https://voice-agent.projive.com/api/start-dispatch', {
  //         method: 'POST',
  //       });
  //       const startData = await startResponse.json();

  //       if (!startData.success) {
  //         throw new Error('Failed to start agent dispatch');
  //       }

  //       console.log('✅ Agent dispatch started successfully');

  //       // 4️⃣ Wait for agent to be ready (LiveKit docs suggest allowing time for agent initialization)
  //       console.log('⏱️  Waiting for agent to be ready...');
  //       await new Promise((resolve) => setTimeout(resolve, 3000)); // 3 second delay for new agents

  //       // 5️⃣ Verify agent is actually ready
  //       console.log('🔍 Verifying agent readiness...');
  //       const verifyResponse = await fetch('http://localhost:8001/check-agents');
  //       // const verifyResponse = await fetch('https://voice-agent.projive.com/api/check-agents');
  //       const verifyStatus = await verifyResponse.json();
  //       if (!verifyStatus.hasActiveAgents) {
  //         throw new Error('Agent failed to initialize properly');
  //       }
  //       console.log('✅ Agent verified as ready');
  //     } else {
  //       console.log(`✅ Using existing agents: ${agentStatus.activeCount} active`);
  //     }

  //     // 6️⃣ Now start the session (this will connect to the room)
  //     console.log('🔗 Connecting to room...');
  //     setSessionStarted(true);
  //   } catch (error) {
  //     console.error('❌ Error starting call:', error);
  //     toastAlert({
  //       title: 'Failed to start call',
  //       description: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
  //     });
  //   } finally {
  //     setIsStartingCall(false);
  //   }
  // };

  useEffect(() => {
    const onDisconnected = () => {
      setSessionStarted(false);
      setConnectionDetails(null); // Clear connection details on disconnect
    };
    const onMediaDevicesError = (error: Error) => {
      toastAlert({
        title: 'Encountered an error with your media devices',
        description: `${error.name}: ${error.message}`,
      });
    };
    room.on(RoomEvent.MediaDevicesError, onMediaDevicesError);
    room.on(RoomEvent.Disconnected, onDisconnected);
    return () => {
      room.off(RoomEvent.Disconnected, onDisconnected);
      room.off(RoomEvent.MediaDevicesError, onMediaDevicesError);
    };
  }, [room]);

  useEffect(() => {
    let aborted = false;
    if (sessionStarted && room.state === 'disconnected' && connectionDetails) {
      Promise.all([
        room.localParticipant.setMicrophoneEnabled(true, undefined, {
          preConnectBuffer: appConfig.isPreConnectBufferEnabled,
        }),
        room.connect(connectionDetails.serverUrl, connectionDetails.participantToken),
      ]).catch((error) => {
        if (aborted) {
          // Once the effect has cleaned up after itself, drop any errors
          return;
        }

        toastAlert({
          title: 'There was an error connecting to the agent',
          description: `${error.name}: ${error.message}`,
        });
      });
    }
    return () => {
      aborted = true;
      room.disconnect();
    };
  }, [room, sessionStarted, connectionDetails, appConfig.isPreConnectBufferEnabled]);

  const { startButtonText } = appConfig;

  return (
    <main>
      <MotionWelcome
        key="welcome"
        startButtonText={isStartingCall ? 'Starting...' : startButtonText}
        onStartCall={handleStartCall}
        disabled={sessionStarted || isStartingCall}
        initial={{ opacity: 1 }}
        animate={{ opacity: sessionStarted ? 0 : 1 }}
        transition={{ duration: 0.5, ease: 'linear', delay: sessionStarted ? 0 : 0.5 }}
      />

      <RoomContext.Provider value={room}>
        <RoomAudioRenderer />
        <StartAudio label="Start Audio" />
        {/* --- */}
        <MotionSessionView
          key="session-view"
          appConfig={appConfig}
          disabled={!sessionStarted}
          sessionStarted={sessionStarted}
          initial={{ opacity: 0 }}
          animate={{ opacity: sessionStarted ? 1 : 0 }}
          transition={{
            duration: 0.5,
            ease: 'linear',
            delay: sessionStarted ? 0.5 : 0,
          }}
        />
      </RoomContext.Provider>

      <Toaster />
    </main>
  );
}