import { HttpException } from './httpException';

export class ValidationException extends HttpException {
  constructor(info: string) {
    const finalMsg = 'Invalid format of input data. ' + info;
    super(400, finalMsg);
  }
}
