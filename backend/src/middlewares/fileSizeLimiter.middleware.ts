import { HttpException } from '@/exceptions/httpException';
import { NextFunction, Request, Response } from 'express';
import { UploadedFile } from 'express-fileupload';

const MB = 200; // Actual limit in MB
const LIMIT_IN_BYTES = MB * 1024 * 1024;

export const FileSizeMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const filesOverLimit = [];

  if (!req.files) {
    throw new HttpException(400, `No files uploaded!`);
  }

  Object.keys(req.files).forEach(key => {
    const file = req.files![key] as UploadedFile;
    if (file.size > LIMIT_IN_BYTES) {
      filesOverLimit.push(file.name);
    }
  });

  if (filesOverLimit.length) {
    throw new HttpException(400, `File size limit exceeded! (${MB}MB)`);
  }

  next();
};
