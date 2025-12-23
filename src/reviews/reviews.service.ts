import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Review } from './entities/reviews.entity';
import { CreateReviewDto } from './DTO/create-review.dto';
import { User } from 'src/users/entities/users.entity';
import { Product } from 'src/products/entities/products.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async create(createReviewDto: CreateReviewDto): Promise<Review> {
    const user = await this.userRepository.findOneBy({ id: createReviewDto.userId });
    const product = await this.productRepository.findOneBy({ id: createReviewDto.productId });
    const review = this.reviewRepository.create({
      ...createReviewDto,
      user,
      product,
    });
    return await this.reviewRepository.save(review);
  }

  async findAll(): Promise<Review[]> {
    return await this.reviewRepository.find({ relations: ['user', 'product'] });
  }

  async findOne(id: number): Promise<Review> {
    return await this.reviewRepository.findOne({ where: { id }, relations: ['user', 'product'] });
  }

  async update(id: number, updateReviewDto: Partial<CreateReviewDto>): Promise<Review> {
    if (updateReviewDto.userId) {
      const user = await this.userRepository.findOneBy({ id: updateReviewDto.userId });
      updateReviewDto = { ...updateReviewDto, user };
    }
    if (updateReviewDto.productId) {
      const product = await this.productRepository.findOneBy({ id: updateReviewDto.productId });
      updateReviewDto = { ...updateReviewDto, product };
    }
    await this.reviewRepository.update(id, updateReviewDto);
    return await this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.reviewRepository.delete(id);
  }
}