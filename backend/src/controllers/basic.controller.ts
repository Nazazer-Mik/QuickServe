import { WSException } from '@/exceptions/wsException';
import { BasicResponseService } from '@/services/basic-response.service';
import { logger } from '@/utils/logger';

interface WSLogPacket {
  type: 'Log';
  sessionID: string;
  body: string;
}

type WSMessageAction = 'STARTED' | 'STOPPED' | 'CRASHED' | 'RESTARTED';
interface WSMessagePacket {
  type: 'Message';
  sessionID: string;
  message: WSMessageAction;
}

type WSPacket = WSMessagePacket | WSLogPacket;

function isWSPacket(value: unknown): value is WSPacket {
  if (!value || typeof value !== 'object') return false;

  const v = value as any;

  if (typeof v.type !== 'string') {
    return false;
  }

  switch (v.type) {
    case 'Message':
      return typeof v.message === 'string' && typeof v.sessionID === 'string';
    case 'Log':
      return typeof v.body === 'string' && typeof v.sessionID === 'string';
    case 'PONG':
      return true;
    default:
      return false;
  }
}

class SocketReceiver {
  public static async parseRoute(data: string) {
    // ---------- DEBUGGING ----------
    logger.info('DATA RECEIVED FROM WS: ');
    logger.info(data);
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

    return {
      type: parsed.type,
      data: {
        ...parsed,
        type: undefined,
      },
    };
  }

  public static async processJob(type: string, data: any) {
    switch (type) {
      case 'Message':
        await SocketReceiver.processMessagePacket(data);
        break;
      case 'Log':
        await SocketReceiver.processLogPacket(data);
        break;
      case 'PONG':
        logger.info('>-< heartbeat >-<');
    }
  }

  public static async processMessagePacket(packet: Omit<WSMessagePacket, 'type'>) {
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
      case 'RESTARTED':
        await BasicResponseService.startSession(packet.sessionID);
        break;
      default:
        throw new WSException('INCOMING', `No handler defined for message action type: ${packet.message}`);
    }
  }

  public static async processLogPacket(packet: Omit<WSLogPacket, 'type'>) {
    await BasicResponseService.addLog(packet.sessionID, packet.body);
  }
}

export default SocketReceiver;
