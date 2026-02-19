import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('contact_cards')
export class ContactCard {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  type: string;

  @Column()
  title: string;

  @Column()
  subtitle: string;

  @Column()
  value: string;
}

@Entity('map_locations')
export class MapLocation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column('float')
  lat: number;

  @Column('float')
  lng: number;
}
