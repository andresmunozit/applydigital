import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    sku: string;

    @Column()
	name: string;

    @Column()
    brand: string;

    @Column()
	model: string;

    @Column()
	category: string;

    @Column()
	color: string;

    @Column()
	price: number;

    @Column()
	currency: string;

    @Column()
	stock: number;
}
