import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom, throwError } from 'rxjs';

interface Product {
	sku: string;
	name: string;
	brand: string;
	model: string;
	category: string;
	color: string;
	price: number;
	currency: string;
	stock: number;
}

interface Data {
    items: {
        fields: Product;
    }[];
}

@Injectable()
export class ContentfulService {
    constructor(
        private readonly httpService: HttpService,
        private configService: ConfigService,
    ){}

    async fetchProducts(): Promise<Product[]> {
        const spaceId = this.configService.get<string>('CONTENTFUL_SPACE_ID')!;
        const environment = this.configService.get<string>('CONTENTFUL_ENVIRONMENT')!;
        const accessToken = this.configService.get<string>('CONTENTFUL_ACCESS_TOKEN')!;
        const contentType = this.configService.get<string>('CONTENTFUL_CONTENT_TYPE')!;
        const url = `https://cdn.contentful.com/spaces/${spaceId}/environments/${environment}/entries?access_token=${accessToken}&content_type=${contentType}`;
            
        const response = await firstValueFrom(
            this.httpService.get<Data>(url, {
                headers: { 'Content-Type': 'application/json' }
            }).pipe(
                catchError((error: AxiosError) => {
                    return throwError(() => new Error(error.message));
                })
            )
        )

        if (!response.data.items) {
            // TODO: log error
            throw new Error('unexpected response format');
        }

        return response.data.items.map(({ fields }) => fields);
    }
}
