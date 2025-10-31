import { Column, Entity, PrimaryGeneratedColumn, DeleteDateColumn } from 'typeorm';

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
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

    @Column({
        type: 'numeric',
        precision: 12,
        scale: 2,
        transformer: {
            to: (value: number) => value,
            from: (value: string) => (value === null ? null : parseFloat(value)),
        },
    })
    price: number;

    @Column()
	currency: string;

    @Column()
	stock: number;

    @DeleteDateColumn({ nullable: true })
    deletedAt?: Date | null;
}
