import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateShippingDto {
  @IsNotEmpty({ message: 'Phone can not be emtpy' })
  @IsString({ message: 'Phone must be string' })
  phone: string;

  @IsOptional()
  @IsString({ message: 'Phone must be string' })
  name: string;

  @IsNotEmpty({ message: 'Address can not be emtpy' })
  @IsString({ message: 'Address must be string' })
  address: string;

  @IsNotEmpty({ message: 'City can not be emtpy' })
  @IsString({ message: 'City must be string' })
  city: string;

  @IsNotEmpty({ message: 'postCode can not be emtpy' })
  @IsString({ message: 'postCode must be string' })
  postCode: string;

  @IsNotEmpty({ message: 'State can not be emtpy' })
  @IsString({ message: 'State must be string' })
  state: string;

  @IsNotEmpty({ message: 'Country can not be emtpy' })
  @IsString({ message: 'Country must be string' })
  country: string;
}
