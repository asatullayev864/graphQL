import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Args, ID, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Product } from './entities/product.entity';

@Resolver('products')
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) { }

  @Query(() => [Product])
  findAllProduct() {
    return this.productsService.findAll();
  }

  @Query(() => Product)
  findOneProduct(@Args('id', { type: () => ID }) id: number) {
    return this.productsService.findOne(+id);
  }

  @Mutation(() => Product)
  createProduct(@Args("createProduct") createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  @Mutation(() => Product)
  updateProduct(
    @Args('id', { type: () => ID }) id: number,
    @Args("updateProduct") updateProductDto: UpdateProductDto
  ) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Mutation(() => ID)
  removeProduct(@Args("id", { type: () => ID }) id: number) {
    return this.productsService.remove(+id);
  }
}
