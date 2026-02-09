import { WSException } from '@/exceptions/wsException';
import { BasicResponseService } from '@/services/basic-response.service';

interface WSLogPacket {
  type: 'Log';
  sessionID: string;
  body: string;
}

type WSMessageAction = 'STARTED' | 'STOPPED' | 'CRASHED';
interface WSMessagePacket {
  type: 'Message';
  sessionID: string;
  message: WSMessageAction;
}

type WSPacket = WSMessagePacket | WSLogPacket;

function isWSPacket(value: unknown): value is WSPacket {
  if (!value || typeof value !== 'object') return false;

  const v = value as any;

  if (typeof v.type !== 'string' || typeof v.sessionID !== 'string') {
    return false;
  }

  switch (v.type) {
    case 'Message':
      return typeof v.message === 'string';
    case 'Log':
      return typeof v.body === 'string';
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
      case 'Message':
        await this.processMessagePacket(parsed);
        break;
      case 'Log':
        await this.processLogPacket(parsed);
        break;
    }
  }

  private static async processMessagePacket(packet: WSMessagePacket) {
    switch (packet.message) {
      case 'STARTED':
        await BasicResponseService.startSession(packet.sessionID);
        break;
      case 'CRASHED':
        await BasicResponseService.crashSession(packet.sessionID);
        break;
      case 'STOPPED':
        await BasicResponseService.stopSession(packet.sessionID);
        break;
      default:
        throw new WSException('INCOMING', `No handler defined for message action type: ${packet.message}`);
    }
  }

  private static async processLogPacket(packet: WSLogPacket) {
    await BasicResponseService.addLog(packet.sessionID, packet.body);
  }
}

export default SocketReceiver;
