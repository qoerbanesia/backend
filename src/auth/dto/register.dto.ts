import { IsEmail, IsNotEmpty, MinLength, Matches } from 'class-validator';

export class RegisterDto {
  @IsNotEmpty({ message: 'Nama lengkap harus diisi' })
  fullName: string;

  @IsEmail({}, { message: 'Email tidak valid' })
  email: string;

  @IsNotEmpty({ message: 'Password harus diisi' })
  @MinLength(6, { message: 'Password minimal 6 karakter' })
  password: string;

  @IsNotEmpty({ message: 'Nomor handphone harus diisi' })
  @Matches(/^(08|\+62)[0-9]{8,13}$/, { message: 'Nomor handphone harus diawali 08 atau +62' })
  phone: string;
}
