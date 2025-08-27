import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { Roles, Unprotected } from 'nest-keycloak-connect';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get('public-health')
  @Unprotected()
  health() {
    return { ok: true, service: 'products' };
  }

// View
@Get()
@Roles({ roles: ['ProductsApiViewer'] })
findAll() {
  return this.products.findAll();
}

@Get(':id')
@Roles({ roles: ['ProductsApiViewer'] })
findOne(@Param('id') id: string) {
  return this.products.findOne(id);
}

// Edit
@Post()
@Roles({ roles: ['ProductsApiWriter'] })
create(@Body() dto: any) {
  return this.products.create(dto);
}

@Put(':id')
@Roles({ roles: ['ProductsApiWriter'] })
update(@Param('id') id: string, @Body() dto: any) {
  return this.products.update(id, dto);
}

@Delete(':id')
@Roles({ roles: ['ProductsApiWriter'] })
remove(@Param('id') id: string) {
  return this.products.remove(id);
}
}
