import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsNotEmpty({ message: 'Title can not be empty' })
  @IsString()
  title: string;

  @IsNotEmpty({ message: 'Desciption can not be empty' })
  @IsString()
  description: string;

  @IsNotEmpty({ message: 'Price can not be empty' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price max decimal places should be 2' },
  )
  @IsPositive({ message: 'Price should be positive number' })
  price: number;

  @IsNotEmpty({ message: 'Stock can not be empty' })
  @IsNumber({}, { message: 'Stock should be a number' })
  @Min(0, { message: 'Stock can not be negative' })
  stock: number;

  @IsNotEmpty({ message: 'Images can not be empty' })
  @IsArray({ message: 'Images should be in array-format' })
  images: string[];

  @IsNotEmpty({ message: 'Category can not be empty' })
  @IsNumber({}, { message: 'Category should be a number' })
  categoryId: number;
}
