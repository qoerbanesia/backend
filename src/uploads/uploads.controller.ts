import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { existsSync, mkdirSync } from 'fs';

@Controller('uploads')
export class UploadsController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      // =========================
      // LIMIT FILE (5 MB)
      // =========================
      limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
      },

      // =========================
      // STORAGE
      // =========================
      storage: diskStorage({
        destination: (req, file, cb) => {
          const uploadPath = './uploads';

          // Auto create folder
          if (!existsSync(uploadPath)) {
            mkdirSync(uploadPath, { recursive: true });
          }

          cb(null, uploadPath);
        },

        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);

          cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
        },
      }),

      // =========================
      // FILTER FILE
      // =========================
      fileFilter: (req, file, cb) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
          return cb(
            new BadRequestException('Hanya file gambar yang diizinkan!'),
            false,
          );
        }

        cb(null, true);
      },
    }),
  )
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('File tidak ditemukan');
    }

    return {
      success: true,
      name: file.filename,
      size: file.size,
      url: `/uploads/${file.filename}`,
    };
  }
}
