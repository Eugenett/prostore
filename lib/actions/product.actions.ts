'use server';

import { connection } from 'next/server';
import { LATEST_PRODUCTS_LIMIT } from '../constants';
import { prisma } from '@/lib/prisma';

export async function getProductBySlug(slug: string) {
    return await prisma.product.findFirst({
        where: {slug: slug}
    })
}

export async function getLatestProducts() {

    await connection();
    
    const products = await prisma.product.findMany({
        take: LATEST_PRODUCTS_LIMIT,
        orderBy: { createdAt: 'desc' }
    })

    return products.map((product) => (
        {
            ...product,
            price: product.price.toString(),
            rating: product.rating.toString()
        }
    ))
}

export async function getFilteredProducts(sort: 'asc' | 'desc') {
    await connection();

    const products = await prisma.product.findMany({
        orderBy: { price: sort },
        where: { stock : {gt: 0 }} 
    })

    return products.map((product) => (
        {
            ...product,
            price: product.price.toString(),
            rating: product.rating.toString()
        }
    ))
}