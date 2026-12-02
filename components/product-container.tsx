'use client';
import { useProductContext } from '@/context/product';
import { PRODUCT } from '@/data/product';
import {
  Price,
  PriceCompareAt,
  PriceCurrent,
  PriceSavings,
} from '@/features/product/price';
import { ProductGallery } from '@/features/product/product-gallery';
import { badgeVariants } from './ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';
import { Activity } from 'react';
import { ProductRating } from '@/features/product/product-rating';
import { ProductSizes } from '@/features/product/product-sizes';
import {
  ProductColorsWrap,
  ProductColorTrigger,
} from '@/features/product/product-colors';
import Image from 'next/image';
import { Separator } from './ui/separator';
import { Button } from './ui/button';
import { HeartIcon, ShoppingBagIcon } from 'lucide-react';

export function ProductContainer() {
  const { activeColor, selectedSize } = useProductContext();
  const color = PRODUCT.colors[activeColor];
  const isSizeAvailable =
    selectedSize !== undefined && color.sizes.includes(selectedSize);

  return (
    <main className="container max-w-6xl mx-auto py-12 px-4 md:py-20 md:px-8">
      <div className="grid gap-10 md:gap-12 md:grid-cols-[3fr_2fr] items-start">
        <ProductGallery
          productImages={color.imagesUrl}
          productName={`${PRODUCT.name} — ${color.color}`}
          className="min-w-0 md:sticky md:top-8 md:self-start"
          layoutId={PRODUCT.id}
        />

        <div className="min-w-0 space-y-10">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-muted-foreground text-sm">
                {PRODUCT.brand} · {PRODUCT.category}
              </span>
              <h1 className="text-3xl lg:text-4xl font-semibold tracking-tight">
                {PRODUCT.name}
              </h1>
            </div>

            <Price
              className="tabular-nums tracking-tighter space-x-2"
              amount={PRODUCT.price}
              compareAt={PRODUCT.compareAtPrice ?? null}
              currency={PRODUCT.currency}
              locale={PRODUCT.locale}
            >
              <PriceCurrent className="text-2xl font-semibold" />
              <PriceCompareAt className="text-sm line-through text-muted-foreground" />
              <PriceSavings
                className={`${badgeVariants({ variant: 'outline' })} text-emerald-700 bg-emerald-100 border-none`}
              >
                Économie
              </PriceSavings>
            </Price>

            <Activity mode={PRODUCT.rating ? 'visible' : 'hidden'}>
              <ProductRating
                rating={PRODUCT.rating ?? 0}
                reviewCount={PRODUCT.reviewCount}
                locale={PRODUCT.locale}
                subject="cet ensemble"
              />
            </Activity>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-medium">Choisir une taille</h2>
              <span className="text-sm text-muted-foreground">
                {color.sizes.length} disponible
                {color.sizes.length > 1 ? 's' : ''}
              </span>
            </div>
            <ProductSizes
              allSizes={PRODUCT.sizes}
              activeItemSizes={color.sizes}
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-medium">Choisir un coloris</h2>
              <span className="flex items-center gap-2 text-sm text-muted-foreground">
                {/* Teinte produit : valeur de donnée, pas un token de thème —
                    aucune classe Tailwind ne peut la porter. */}
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full border border-border"
                  style={{ backgroundColor: color.swatch }}
                />
                {color.color}
              </span>
            </div>

            <ProductColorsWrap id={PRODUCT.id}>
              {PRODUCT.colors.map((item, index) => (
                <ProductColorTrigger
                  className="size-16"
                  index={index}
                  key={item.id}
                  aria-label={`Coloris ${item.color}`}
                  title={item.color}
                >
                  <div className="relative size-full">
                    <Image
                      src={item.imagesUrl[0]}
                      sizes="64px"
                      fill
                      className="object-cover rounded-sm"
                      alt={`${PRODUCT.name}, coloris ${item.color}`}
                    />
                  </div>
                </ProductColorTrigger>
              ))}
            </ProductColorsWrap>
          </div>

          <div className="space-y-3">
            <Button
              size="lg"
              className="w-full py-6 rounded-full"
              disabled={!isSizeAvailable}
            >
              {isSizeAvailable
                ? `Ajouter au panier · ${selectedSize}`
                : 'Choisissez une taille'}
              <ShoppingBagIcon aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full py-6 rounded-full"
            >
              Ajouter aux favoris
              <HeartIcon aria-hidden="true" />
            </Button>
          </div>

          <Card className="bg-muted">
            <CardHeader>
              <CardTitle>Détails du produit</CardTitle>
              {/* text-foreground/65 et non text-muted-foreground : sur le gris
                  de la carte ce dernier tombe à 4,35:1, sous le seuil AA. */}
              <CardDescription className="text-foreground/65">
                Composition, entretien, conseils de taille et conditions de
                retour.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible defaultValue="description">
                <AccordionItem value="description">
                  <AccordionTrigger className="text-base">
                    Description
                  </AccordionTrigger>
                  <AccordionContent className="leading-relaxed text-foreground/65">
                    {PRODUCT.description}
                  </AccordionContent>
                </AccordionItem>

                {PRODUCT.details.map((detail) => (
                  <AccordionItem key={detail.id} value={detail.id}>
                    <AccordionTrigger className="text-base">
                      {detail.title}
                    </AccordionTrigger>
                    <AccordionContent className="leading-relaxed text-foreground/65">
                      {detail.body}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
