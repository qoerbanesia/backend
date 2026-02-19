import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateArticleDto {
  @IsNotEmpty({ message: 'Judul artikel harus diisi' })
  @IsString()
  title: string;

  @IsNotEmpty({ message: 'Konten artikel harus diisi' })
  @IsString()
  content: string;

  @IsNotEmpty({ message: 'Kategori harus diisi' })
  @IsString()
  category: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsString()
  author?: string;

  @IsOptional()
  isDraft?: boolean;

  @IsOptional()
  scheduledAt?: Date;
}

export class UpdateArticleDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  imageUrl?: string;

  @IsOptional()
  @IsString()
  author?: string;

  @IsOptional()
  isDraft?: boolean;

  @IsOptional()
  scheduledAt?: Date;
}
