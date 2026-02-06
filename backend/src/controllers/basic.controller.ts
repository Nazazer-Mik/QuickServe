import { WSException } from '@/exceptions/wsException';
import { BasicResponseService } from '@/services/basic-response.service';

interface WSLogPacket {
  type: 'LOG';
  sessionId: string;
  log: string;
}

type WSMessageAction = 'STARTED' | 'STOPPED' | 'CRASHED';
interface WSMessagePacket {
  type: 'MESSAGE';
  sessionId: string;
  message: WSMessageAction;
}

type WSPacket = WSMessagePacket | WSLogPacket;

function isWSPacket(value: unknown): value is WSPacket {
  if (!value || typeof value !== 'object') return false;

  const v = value as any;

  if (typeof v.type !== 'string' || typeof v.sessionId !== 'string') {
    return false;
  }

  switch (v) {
    case 'MESSAGE':
      return typeof v.message === 'string';
    case 'LOG':
      return typeof v.log === 'string';
    default:
      return false;
  }
}

class SocketReceiver {
  public static async findRoute(data: string) {
    // ---------- DEBUGGING ----------
    console.log('DATA RECEIVED FROM WS: ');
    console.log(data);
    // ---------- --------- ----------

    let parsed: unknown;

    try {
      parsed = JSON.parse(data);
    } catch (e) {
      throw new WSException('INCOMING', `Received message has invalid JSON: \n${parsed}`);
    }

    if (!isWSPacket(parsed)) {
      throw new WSException('INCOMING', `Invalid WebSocket packet shape: \n${parsed}`);
    }

    switch (parsed.type) {
      case 'MESSAGE':
        await this.processMessagePacket(parsed);
        break;
      case 'LOG':
        await this.processLogPacket(parsed);
        break;
    }
  }

  private static async processMessagePacket(packet: WSMessagePacket) {
    switch (packet.message) {
      case 'STARTED':
        await BasicResponseService.startSession(packet.sessionId);
        break;
      case 'CRASHED':
        await BasicResponseService.crashSession(packet.sessionId);
        break;
      case 'STOPPED':
        await BasicResponseService.stopSession(packet.sessionId);
        break;
      default:
        throw new WSException('INCOMING', `No handler defined for message action type: ${packet.message}`);
    }
  }

  private static async processLogPacket(packet: WSLogPacket) {
    await BasicResponseService.addLog(packet.sessionId, packet.log);
  }
}

export default SocketReceiver;
