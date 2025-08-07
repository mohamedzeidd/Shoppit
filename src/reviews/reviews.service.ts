import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateReviewDto } from './dto/update-review.dto';
import { UserEntity } from 'src/users/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ReviewEntity } from './entities/review.entity';
import { Repository } from 'typeorm';
import { ProductsService } from 'src/products/products.service';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(ReviewEntity)
    private readonly reviewRepository: Repository<ReviewEntity>,
    private readonly productService: ProductsService,
  ) {}

  async create(
    createReviewDto: CreateReviewDto,
    currentUser: UserEntity,
  ): Promise<ReviewEntity> {
    const product = await this.productService.findOne(
      createReviewDto.productId,
    );
    let review = await this.findOnyByUserAndProduct(
      currentUser.id,
      createReviewDto.productId,
    );
    if (!review) {
      review = this.reviewRepository.create(createReviewDto);
      review.user = currentUser;
      review.product = product;
    } else {
      review.comment = createReviewDto.comment;
      review.rating = createReviewDto.rating;
    }
    return await this.reviewRepository.save(review);
  }

  async findAll() {
    const reviews = await this.reviewRepository.find({
      relations: {
        user: true,
        product: {
          category: true,
        },
      },
    });
    return reviews;
  }

  async findAllWithProduct(id: number): Promise<ReviewEntity[]> {
    const product = await this.productService.findOne(id);
    const reviews = await this.reviewRepository.find({
      where: {
        product: { id },
      },
      relations: {
        user: true,
        product: {
          category: true,
        },
      },
    });
    return reviews;
  }

  async findOne(id: number): Promise<ReviewEntity> {
    const review = await this.reviewRepository.findOne({
      where: { id },
      relations: {
        user: true,
        product: {
          category: true,
        },
      },
    });
    if (!review) throw new NotFoundException('Review not found with that id');
    return review;
  }

  async remove(id: number):Promise<{message:string}> {
    const review = await this.findOne(id);
    await  this.reviewRepository.delete(id);
    return {message:"Review has been deleted"}
  }

  async findOnyByUserAndProduct(userId: number, productId) {
    return await this.reviewRepository.findOne({
      where: {
        user: {
          id: userId,
        },
        product: {
          id: productId,
        },
      },
      relations: {
        user: true,
        product: {
          category: true,
        },
      },
    });
  }
}
