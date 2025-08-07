import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateReviewDto {


@IsNotEmpty({message:"Product id should not be empty"})
@IsNumber({} , {message:"Product id should be a number"})    
productId:number

@IsNotEmpty({message:"Rating can not be empty"})
@IsNumber()
rating:number

@IsNotEmpty({message:"Comment can not be empty"})
@IsString()
comment:string

}
