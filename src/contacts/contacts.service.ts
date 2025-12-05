
// src/Contacts/contacts.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contact } from './contacts.entity';

@Injectable()
export class ContactsService {
  constructor(
    @InjectRepository(Contact)
    private contactsRepository: Repository<Contact>,
  ) {}

  async findAll(): Promise<Contact[]> {
    return this.contactsRepository.find();
  }

  async findOne(id: number): Promise<Contact | null> {
    return this.contactsRepository.findOneBy({ id });
  }

  async create(contact: Partial<Contact>): Promise<Contact> {
    const newContact = this.contactsRepository.create(contact);
    return this.contactsRepository.save(newContact);
  }

  async update(id: number, Contact: Partial<Contact>): Promise<Contact | null> {
    await this.contactsRepository.update(id, Contact);
    return this.contactsRepository.findOneBy({ id });
  }

  async remove(id: number): Promise<void> {
    await this.contactsRepository.delete(id);
  }
}