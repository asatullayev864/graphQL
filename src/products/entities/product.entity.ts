import { Field, Float, ID, ObjectType } from "@nestjs/graphql";
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@ObjectType()
@Entity()
export class Product {
    @Field(() => ID)
    @PrimaryGeneratedColumn()
    id: number;

    @Field()
    @Column()
    name: string;

    @Field({ nullable: true })
    @Column({ nullable: true })
    description: string;

    @Field(() => Float)
    @Column("decimal", { precision: 10, scale: 2 })
    price: number;

    @Field()
    @Column({ default: 0 })
    stock: number;

    @Field({ nullable: true })
    @Column({ nullable: true }) // nullable: true bu => kiritmasa ham bolaveradi degani
    image: string;

    @Field()
    @Column({ default: true })
    isActive: boolean;

    @Field()
    @CreateDateColumn()
    createdAt: Date;

    @Field()
    @UpdateDateColumn()
    updatedAt: Date;
}
