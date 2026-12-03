import { HttpException } from '@/exceptions/httpException';
import { NextFunction, Request, Response } from 'express';
import { UploadedFile } from 'express-fileupload';

const PERMITTED_EXTENSIONS = ['.zip', '.wld', '.msav', '.png', '.jpg', '.jpeg'];

export const FileExtensionMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const incorrectExtensions = [];

  if (!req.files) {
    throw new HttpException(400, `No files uploaded!`);
  }

  Object.keys(req.files).forEach(key => {
    const file = req.files![key] as UploadedFile;
    const extension = '.' + file.name.split('.').reverse()[0];

    if (!PERMITTED_EXTENSIONS.filter(e => e === extension).length) {
      incorrectExtensions.push(extension);
    }
  });

  if (incorrectExtensions.length) {
    throw new HttpException(400, `Uploaded extension(s) are not supported!`);
  }

  next();
};
