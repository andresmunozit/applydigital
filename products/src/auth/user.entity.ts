import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    DeleteDateColumn,
    Index,
} from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Index({ unique: true })
    @Column({ unique: true })
    email: string;

    @Column({ name: 'password_hash', select: false })
    passwordHash: string;

    @DeleteDateColumn({ nullable: true })
    deletedAt?: Date | null;
}
