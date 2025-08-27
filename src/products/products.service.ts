import { Injectable } from '@nestjs/common';

type Product = { id: string; name: string; price: number };

@Injectable()
export class ProductsService {
  private items: Product[] = [
    { id: '1', name: 'Keyboard', price: 49.99 },
    { id: '2', name: 'Mouse', price: 19.99 },
  ];

  findAll() {
    return this.items;
  }

  findOne(id: string) {
    const found = this.items.find((p) => p.id === id);
    if (!found) {
      return { message: 'Not found' };
    }
    return found;
  }

  create(dto: Partial<Product>) {
    const id = String(this.items.length + 1);
    const item: Product = {
      id,
      name: dto.name ?? `Product #${id}`,
      price: typeof dto.price === 'number' ? dto.price : 0,
    };
    this.items.push(item);
    return item;
  }

  update(id: string, dto: Partial<Product>) {
    const idx = this.items.findIndex((p) => p.id === id);
    if (idx === -1) return { message: 'Not found' };
    this.items[idx] = { ...this.items[idx], ...dto, id };
    return this.items[idx];
  }

  remove(id: string) {
    const idx = this.items.findIndex((p) => p.id === id);
    if (idx === -1) return { message: 'Not found' };
    const [deleted] = this.items.splice(idx, 1);
    return deleted;
  }
}
