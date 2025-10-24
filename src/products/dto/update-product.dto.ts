import { Field, InputType } from "@nestjs/graphql";

@InputType()
export class UpdateProductDto {
    @Field({ nullable: true })
    name?: string;

    @Field({ nullable: true })
    description?: string;

    @Field({ nullable: true })
    price?: number;

    @Field({ nullable: true })
    stock?: number;

    @Field({ nullable: true })
    image?: string;

    @Field({ nullable: true })
    isActive?: boolean;
}
