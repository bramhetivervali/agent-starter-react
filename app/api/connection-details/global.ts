// Global store for the room name
let _currentRoomName: string | null = null;

export function setCurrentRoomName(name: string | null) {
  _currentRoomName = name;
}

export function getCurrentRoomName(): string | null {
  return _currentRoomName;
}
