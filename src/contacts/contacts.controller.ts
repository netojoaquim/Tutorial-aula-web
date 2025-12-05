// src/contacts/contacts.controller.ts
import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { Contact } from './contacts.entity';

@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  @Get()
  findAll(): Promise<Contact[]> {
    return this.contactsService.findAll();
  }

  @Post()
  create(@Body() Contact: Partial<Contact>): Promise<Contact> {
    return this.contactsService.create(Contact);
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Contact | null> {
    return this.contactsService.findOne(id);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.contactsService.remove(id);
  }
}