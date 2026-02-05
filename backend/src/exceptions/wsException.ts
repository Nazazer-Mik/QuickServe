type MessageDirection = 'INCOMING' | 'OUTGOING';

export class WSException extends Error {
  private direction: MessageDirection;
  public message: string;

  constructor(direction: MessageDirection, message: string) {
    super(message);
    this.direction = direction;
    this.message = message;
  }

  public toString() {
    return `WebSocket Exception! \nRequest type: ${this.direction}. \nDescription: ${this.message}.`;
  }
}
