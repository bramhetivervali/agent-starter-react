// // import * as React from 'react';
// // import { Track } from 'livekit-client';
// // import {
// //   type TrackReferenceOrPlaceholder,
// //   useLocalParticipant,
// //   usePersistentUserChoices,
// //   useRoomContext,
// //   useTrackToggle,
// // } from '@livekit/components-react';
// // import { usePublishPermissions } from './use-publish-permissions';

// // export interface ControlBarControls {
// //   microphone?: boolean;
// //   screenShare?: boolean;
// //   chat?: boolean;
// //   camera?: boolean;
// //   leave?: boolean;
// // }

// // export interface UseAgentControlBarProps {
// //   controls?: ControlBarControls;
// //   saveUserChoices?: boolean;
// //   onDeviceError?: (error: { source: Track.Source; error: Error }) => void;
// // }

// // export interface UseAgentControlBarReturn {
// //   micTrackRef: TrackReferenceOrPlaceholder;
// //   visibleControls: ControlBarControls;
// //   microphoneToggle: ReturnType<typeof useTrackToggle<Track.Source.Microphone>>;
// //   cameraToggle: ReturnType<typeof useTrackToggle<Track.Source.Camera>>;
// //   screenShareToggle: ReturnType<typeof useTrackToggle<Track.Source.ScreenShare>>;
// //   handleDisconnect: () => void;
// //   handleAudioDeviceChange: (deviceId: string) => void;
// //   handleVideoDeviceChange: (deviceId: string) => void;
// // }

// // export function useAgentControlBar(props: UseAgentControlBarProps = {}): UseAgentControlBarReturn {
// //   const { controls, saveUserChoices = true } = props;
// //   const visibleControls = {
// //     leave: true,
// //     ...controls,
// //   };
// //   const { microphoneTrack, localParticipant } = useLocalParticipant();
// //   const publishPermissions = usePublishPermissions();
// //   const room = useRoomContext();

// //   const microphoneToggle = useTrackToggle({
// //     source: Track.Source.Microphone,
// //     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Microphone, error }),
// //   });
// //   const cameraToggle = useTrackToggle({
// //     source: Track.Source.Camera,
// //     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Camera, error }),
// //   });
// //   const screenShareToggle = useTrackToggle({
// //     source: Track.Source.ScreenShare,
// //     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.ScreenShare, error }),
// //   });

// //   const micTrackRef = React.useMemo(() => {
// //     return {
// //       participant: localParticipant,
// //       source: Track.Source.Microphone,
// //       publication: microphoneTrack,
// //     };
// //   }, [localParticipant, microphoneTrack]);

// //   visibleControls.microphone ??= publishPermissions.microphone;
// //   visibleControls.screenShare ??= publishPermissions.screenShare;
// //   visibleControls.camera ??= publishPermissions.camera;
// //   visibleControls.chat ??= publishPermissions.data;

// //   const {
// //     saveAudioInputEnabled,
// //     saveAudioInputDeviceId,
// //     saveVideoInputEnabled,
// //     saveVideoInputDeviceId,
// //   } = usePersistentUserChoices({
// //     preventSave: !saveUserChoices,
// //   });

// //   const handleDisconnect = React.useCallback(async () => {
// //     if (room) {
// //       await room.disconnect();
// //     }
// //   }, [room]);

// //   const handleAudioDeviceChange = React.useCallback(
// //     (deviceId: string) => {
// //       saveAudioInputDeviceId(deviceId ?? 'default');
// //     },
// //     [saveAudioInputDeviceId]
// //   );

// //   const handleVideoDeviceChange = React.useCallback(
// //     (deviceId: string) => {
// //       saveVideoInputDeviceId(deviceId ?? 'default');
// //     },
// //     [saveVideoInputDeviceId]
// //   );

// //   const handleToggleCamera = React.useCallback(
// //     async (enabled?: boolean) => {
// //       if (screenShareToggle.enabled) {
// //         screenShareToggle.toggle(false);
// //       }
// //       await cameraToggle.toggle(enabled);
// //       // persist video input enabled preference
// //       saveVideoInputEnabled(!cameraToggle.enabled);
// //     },
// //     [cameraToggle.enabled, screenShareToggle.enabled]
// //   );

// //   const handleToggleMicrophone = React.useCallback(
// //     async (enabled?: boolean) => {
// //       await microphoneToggle.toggle(enabled);
// //       // persist audio input enabled preference
// //       saveAudioInputEnabled(!microphoneToggle.enabled);
// //     },
// //     [microphoneToggle.enabled]
// //   );

// //   const handleToggleScreenShare = React.useCallback(
// //     async (enabled?: boolean) => {
// //       if (cameraToggle.enabled) {
// //         cameraToggle.toggle(false);
// //       }
// //       await screenShareToggle.toggle(enabled);
// //     },
// //     [screenShareToggle.enabled, cameraToggle.enabled]
// //   );

// //   return {
// //     micTrackRef,
// //     visibleControls,
// //     cameraToggle: {
// //       ...cameraToggle,
// //       toggle: handleToggleCamera,
// //     },
// //     microphoneToggle: {
// //       ...microphoneToggle,
// //       toggle: handleToggleMicrophone,
// //     },
// //     screenShareToggle: {
// //       ...screenShareToggle,
// //       toggle: handleToggleScreenShare,
// //     },
// //     handleDisconnect,
// //     handleAudioDeviceChange,
// //     handleVideoDeviceChange,
// //   };
// // }
// import * as React from 'react';
// import { Track } from 'livekit-client';
// import {
//   type TrackReferenceOrPlaceholder,
//   useLocalParticipant,
//   usePersistentUserChoices,
//   useRoomContext,
//   useTrackToggle,
// } from '@livekit/components-react';
// import { usePublishPermissions } from './use-publish-permissions';

// export interface ControlBarControls {
//   microphone?: boolean;
//   screenShare?: boolean;
//   chat?: boolean;
//   camera?: boolean;
//   leave?: boolean;
// }

// export interface UseAgentControlBarProps {
//   controls?: ControlBarControls;
//   saveUserChoices?: boolean;
//   onDeviceError?: (error: { source: Track.Source; error: Error }) => void;
// }

// export interface UseAgentControlBarReturn {
//   micTrackRef: TrackReferenceOrPlaceholder;
//   visibleControls: ControlBarControls;
//   microphoneToggle: ReturnType<typeof useTrackToggle<Track.Source.Microphone>>;
//   cameraToggle: ReturnType<typeof useTrackToggle<Track.Source.Camera>>;
//   screenShareToggle: ReturnType<typeof useTrackToggle<Track.Source.ScreenShare>>;
//   handleDisconnect: () => void;
//   handleAudioDeviceChange: (deviceId: string) => void;
//   handleVideoDeviceChange: (deviceId: string) => void;
// }

// export function useAgentControlBar(props: UseAgentControlBarProps = {}): UseAgentControlBarReturn {
//   const { controls, saveUserChoices = true } = props;
//   const visibleControls = {
//     leave: true,
//     ...controls,
//   };
//   const { microphoneTrack, localParticipant } = useLocalParticipant();
//   const publishPermissions = usePublishPermissions();
//   const room = useRoomContext();

//   const microphoneToggle = useTrackToggle({
//     source: Track.Source.Microphone,
//     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Microphone, error }),
//   });
//   const cameraToggle = useTrackToggle({
//     source: Track.Source.Camera,
//     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Camera, error }),
//   });
//   const screenShareToggle = useTrackToggle({
//     source: Track.Source.ScreenShare,
//     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.ScreenShare, error }),
//   });

//   const micTrackRef = React.useMemo(() => {
//     return {
//       participant: localParticipant,
//       source: Track.Source.Microphone,
//       publication: microphoneTrack,
//     };
//   }, [localParticipant, microphoneTrack]);

//   visibleControls.microphone ??= publishPermissions.microphone;
//   visibleControls.screenShare ??= publishPermissions.screenShare;
//   visibleControls.camera ??= publishPermissions.camera;
//   visibleControls.chat ??= publishPermissions.data;

//   const {
//     saveAudioInputEnabled,
//     saveAudioInputDeviceId,
//     saveVideoInputEnabled,
//     saveVideoInputDeviceId,
//   } = usePersistentUserChoices({
//     preventSave: !saveUserChoices,
//   });

//   const handleDisconnect = React.useCallback(async () => {
//     try {
//       // 1️⃣ Disconnect the LiveKit room locally first
//       if (room) {
//         await room.disconnect();
//         console.log('Room disconnected locally');
//       }

//       // 2️⃣ Call your FastAPI API running on port 8001 to close agents
//       const response = await fetch('http://localhost:8001/close-agents', {
//       // const response = await fetch('https://voice-agent.projive.com/v1/api/close-agents', {
//         method: 'POST',
//       });

//       const data = await response.json();
//       console.log('Close agents API response:', data);

//       // 3️⃣ Add a flag to prevent immediate reconnection
//       sessionStorage.setItem('userDisconnected', Date.now().toString());
//     } catch (err) {
//       console.error('Error disconnecting:', err);
//     }
//   }, [room]);

//   const handleAudioDeviceChange = React.useCallback(
//     (deviceId: string) => {
//       saveAudioInputDeviceId(deviceId ?? 'default');
//     },
//     [saveAudioInputDeviceId]
//   );

//   const handleVideoDeviceChange = React.useCallback(
//     (deviceId: string) => {
//       saveVideoInputDeviceId(deviceId ?? 'default');
//     },
//     [saveVideoInputDeviceId]
//   );

//   const handleToggleCamera = React.useCallback(
//     async (enabled?: boolean) => {
//       if (screenShareToggle.enabled) {
//         screenShareToggle.toggle(false);
//       }
//       await cameraToggle.toggle(enabled);
//       // persist video input enabled preference
//       saveVideoInputEnabled(!cameraToggle.enabled);
//     },
//     [cameraToggle.enabled, screenShareToggle.enabled]
//   );

//   const handleToggleMicrophone = React.useCallback(
//     async (enabled?: boolean) => {
//       await microphoneToggle.toggle(enabled);
//       // persist audio input enabled preference
//       saveAudioInputEnabled(!microphoneToggle.enabled);
//     },
//     [microphoneToggle.enabled]
//   );

//   const handleToggleScreenShare = React.useCallback(
//     async (enabled?: boolean) => {
//       if (cameraToggle.enabled) {
//         cameraToggle.toggle(false);
//       }
//       await screenShareToggle.toggle(enabled);
//     },
//     [screenShareToggle.enabled, cameraToggle.enabled]
//   );

//   return {
//     micTrackRef,
//     visibleControls,
//     cameraToggle: {
//       ...cameraToggle,
//       toggle: handleToggleCamera,
//     },
//     microphoneToggle: {
//       ...microphoneToggle,
//       toggle: handleToggleMicrophone,
//     },
//     screenShareToggle: {
//       ...screenShareToggle,
//       toggle: handleToggleScreenShare,
//     },
//     handleDisconnect,
//     handleAudioDeviceChange,
//     handleVideoDeviceChange,
//   };
// }
// // import * as React from 'react';
// // import { Track } from 'livekit-client';
// // import {
// //   type TrackReferenceOrPlaceholder,
// //   useLocalParticipant,
// //   usePersistentUserChoices,
// //   useRoomContext,
// //   useTrackToggle,
// // } from '@livekit/components-react';
// // import { usePublishPermissions } from './use-publish-permissions';

// // export interface ControlBarControls {
// //   microphone?: boolean;
// //   screenShare?: boolean;
// //   chat?: boolean;
// //   camera?: boolean;
// //   leave?: boolean;
// // }

// // export interface UseAgentControlBarProps {
// //   controls?: ControlBarControls;
// //   saveUserChoices?: boolean;
// //   onDeviceError?: (error: { source: Track.Source; error: Error }) => void;
// // }

// // export interface UseAgentControlBarReturn {
// //   micTrackRef: TrackReferenceOrPlaceholder;
// //   visibleControls: ControlBarControls;
// //   microphoneToggle: ReturnType<typeof useTrackToggle<Track.Source.Microphone>>;
// //   cameraToggle: ReturnType<typeof useTrackToggle<Track.Source.Camera>>;
// //   screenShareToggle: ReturnType<typeof useTrackToggle<Track.Source.ScreenShare>>;
// //   handleDisconnect: () => void;
// //   handleAudioDeviceChange: (deviceId: string) => void;
// //   handleVideoDeviceChange: (deviceId: string) => void;
// // }

// // export function useAgentControlBar(props: UseAgentControlBarProps = {}): UseAgentControlBarReturn {
// //   const { controls, saveUserChoices = true } = props;
// //   const visibleControls = {
// //     leave: true,
// //     ...controls,
// //   };
// //   const { microphoneTrack, localParticipant } = useLocalParticipant();
// //   const publishPermissions = usePublishPermissions();
// //   const room = useRoomContext();

// //   const microphoneToggle = useTrackToggle({
// //     source: Track.Source.Microphone,
// //     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Microphone, error }),
// //   });
// //   const cameraToggle = useTrackToggle({
// //     source: Track.Source.Camera,
// //     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Camera, error }),
// //   });
// //   const screenShareToggle = useTrackToggle({
// //     source: Track.Source.ScreenShare,
// //     onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.ScreenShare, error }),
// //   });

// //   const micTrackRef = React.useMemo(() => {
// //     return {
// //       participant: localParticipant,
// //       source: Track.Source.Microphone,
// //       publication: microphoneTrack,
// //     };
// //   }, [localParticipant, microphoneTrack]);

// //   visibleControls.microphone ??= publishPermissions.microphone;
// //   visibleControls.screenShare ??= publishPermissions.screenShare;
// //   visibleControls.camera ??= publishPermissions.camera;
// //   visibleControls.chat ??= publishPermissions.data;

// //   const {
// //     saveAudioInputEnabled,
// //     saveAudioInputDeviceId,
// //     saveVideoInputEnabled,
// //     saveVideoInputDeviceId,
// //   } = usePersistentUserChoices({
// //     preventSave: !saveUserChoices,
// //   });

// //   const handleDisconnect = React.useCallback(async () => {
// //     if (room) {
// //       await room.disconnect();
// //     }
// //   }, [room]);

// //   const handleAudioDeviceChange = React.useCallback(
// //     (deviceId: string) => {
// //       saveAudioInputDeviceId(deviceId ?? 'default');
// //     },
// //     [saveAudioInputDeviceId]
// //   );

// //   const handleVideoDeviceChange = React.useCallback(
// //     (deviceId: string) => {
// //       saveVideoInputDeviceId(deviceId ?? 'default');
// //     },
// //     [saveVideoInputDeviceId]
// //   );

// //   const handleToggleCamera = React.useCallback(
// //     async (enabled?: boolean) => {
// //       if (screenShareToggle.enabled) {
// //         screenShareToggle.toggle(false);
// //       }
// //       await cameraToggle.toggle(enabled);
// //       // persist video input enabled preference
// //       saveVideoInputEnabled(!cameraToggle.enabled);
// //     },
// //     [cameraToggle.enabled, screenShareToggle.enabled]
// //   );

// //   const handleToggleMicrophone = React.useCallback(
// //     async (enabled?: boolean) => {
// //       await microphoneToggle.toggle(enabled);
// //       // persist audio input enabled preference
// //       saveAudioInputEnabled(!microphoneToggle.enabled);
// //     },
// //     [microphoneToggle.enabled]
// //   );

// //   const handleToggleScreenShare = React.useCallback(
// //     async (enabled?: boolean) => {
// //       if (cameraToggle.enabled) {
// //         cameraToggle.toggle(false);
// //       }
// //       await screenShareToggle.toggle(enabled);
// //     },
// //     [screenShareToggle.enabled, cameraToggle.enabled]
// //   );

// //   return {
// //     micTrackRef,
// //     visibleControls,
// //     cameraToggle: {
// //       ...cameraToggle,
// //       toggle: handleToggleCamera,
// //     },
// //     microphoneToggle: {
// //       ...microphoneToggle,
// //       toggle: handleToggleMicrophone,
// //     },
// //     screenShareToggle: {
// //       ...screenShareToggle,
// //       toggle: handleToggleScreenShare,
// //     },
// //     handleDisconnect,
// //     handleAudioDeviceChange,
// //     handleVideoDeviceChange,
// //   };
// // }

import * as React from 'react';

import { Track } from 'livekit-client';
import {
  type TrackReferenceOrPlaceholder,
  useLocalParticipant,
  usePersistentUserChoices,
  useRoomContext,
  useTrackToggle,
} from '@livekit/components-react';
import { usePublishPermissions } from './use-publish-permissions';

export interface ControlBarControls {
  microphone?: boolean;
  screenShare?: boolean;
  chat?: boolean;
  camera?: boolean;
  leave?: boolean;
}

export interface UseAgentControlBarProps {
  controls?: ControlBarControls;
  saveUserChoices?: boolean;
  onDeviceError?: (error: { source: Track.Source; error: Error }) => void;
}

export interface UseAgentControlBarReturn {
  micTrackRef: TrackReferenceOrPlaceholder;
  visibleControls: ControlBarControls;
  microphoneToggle: ReturnType<typeof useTrackToggle<Track.Source.Microphone>>;
  cameraToggle: ReturnType<typeof useTrackToggle<Track.Source.Camera>>;
  screenShareToggle: ReturnType<typeof useTrackToggle<Track.Source.ScreenShare>>;
  handleDisconnect: () => void;
  handleAudioDeviceChange: (deviceId: string) => void;
  handleVideoDeviceChange: (deviceId: string) => void;
}



async function getRoomNameFromFile(): Promise<string | null> {
  try {
    const res = await fetch('/participant_token.txt');
    if (!res.ok) return null;
    const text = (await res.text()).trim();
    return text || null;
  } catch (err) {
    console.error('Error fetching participant token file:', err);
    return null;
  }
}

export function useAgentControlBar(props: UseAgentControlBarProps = {}): UseAgentControlBarReturn {
  const { controls, saveUserChoices = true } = props;
  const visibleControls = { leave: true, ...controls };
  const { microphoneTrack, localParticipant } = useLocalParticipant();
  const publishPermissions = usePublishPermissions();
  const room = useRoomContext();

  const microphoneToggle = useTrackToggle({
    source: Track.Source.Microphone,
    onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Microphone, error }),
  });
  const cameraToggle = useTrackToggle({
    source: Track.Source.Camera,
    onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.Camera, error }),
  });
  const screenShareToggle = useTrackToggle({
    source: Track.Source.ScreenShare,
    onDeviceError: (error) => props.onDeviceError?.({ source: Track.Source.ScreenShare, error }),
  });

  const micTrackRef = React.useMemo(() => ({
    participant: localParticipant,
    source: Track.Source.Microphone,
    publication: microphoneTrack,
  }), [localParticipant, microphoneTrack]);

  visibleControls.microphone ??= publishPermissions.microphone;
  visibleControls.screenShare ??= publishPermissions.screenShare;
  visibleControls.camera ??= publishPermissions.camera;
  visibleControls.chat ??= publishPermissions.data;

  const { saveAudioInputEnabled, saveAudioInputDeviceId, saveVideoInputEnabled, saveVideoInputDeviceId } =
    usePersistentUserChoices({ preventSave: !saveUserChoices });

  const handleDisconnect = React.useCallback(async () => {
  try {
    if (room) await room.disconnect();

    const roomName = await getRoomNameFromFile(); // await here
    if (!roomName) {
      console.warn('No room name found in participant_token.txt');
      return;
    }

    const response = await fetch('http://localhost:8001/close-agents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ room_name: roomName }),
    });
    const data = await response.json();
    console.log('Close agents API response:', data);

    sessionStorage.setItem('userDisconnected', Date.now().toString());
  } catch (err) {
    console.error('Error disconnecting:', err);
  }
}, [room]);


  const handleAudioDeviceChange = React.useCallback(
    (deviceId: string) => { saveAudioInputDeviceId(deviceId ?? 'default'); },
    [saveAudioInputDeviceId]
  );

  const handleVideoDeviceChange = React.useCallback(
    (deviceId: string) => { saveVideoInputDeviceId(deviceId ?? 'default'); },
    [saveVideoInputDeviceId]
  );

  const handleToggleCamera = React.useCallback(
    async (enabled?: boolean) => {
      if (screenShareToggle.enabled) screenShareToggle.toggle(false);
      await cameraToggle.toggle(enabled);
      saveVideoInputEnabled(!cameraToggle.enabled);
    },
    [cameraToggle.enabled, screenShareToggle.enabled]
  );

  const handleToggleMicrophone = React.useCallback(
    async (enabled?: boolean) => {
      await microphoneToggle.toggle(enabled);
      saveAudioInputEnabled(!microphoneToggle.enabled);
    },
    [microphoneToggle.enabled]
  );

  const handleToggleScreenShare = React.useCallback(
    async (enabled?: boolean) => {
      if (cameraToggle.enabled) cameraToggle.toggle(false);
      await screenShareToggle.toggle(enabled);
    },
    [screenShareToggle.enabled, cameraToggle.enabled]
  );

  return {
    micTrackRef,
    visibleControls,
    cameraToggle: { ...cameraToggle, toggle: handleToggleCamera },
    microphoneToggle: { ...microphoneToggle, toggle: handleToggleMicrophone },
    screenShareToggle: { ...screenShareToggle, toggle: handleToggleScreenShare },
    handleDisconnect,
    handleAudioDeviceChange,
    handleVideoDeviceChange,
  };
}
