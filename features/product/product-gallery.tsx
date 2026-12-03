'use client';
import React from 'react';
import {
  ProductCarousel,
  ProductCarouselSlide,
  ProductCarouselThumbnail,
  ProductCarouselWrapper,
} from '../../components/systaliko-ui/product-carousel';
import Image from 'next/image';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ProductGalleryProps extends React.ComponentProps<'div'> {
  productImages: string[];
  layoutId: string;
  productName?: string;
}

export function ProductGallery({
  productImages,
  layoutId,
  productName,
  ...props
}: ProductGalleryProps) {
  return (
    <div {...props}>
      <ProductCarousel
        id="product-carousel"
        className="flex flex-col-reverse gap-4 md:flex-row md:items-start"
      >
        <ScrollArea
          orientation="horizontal"
          viewportClassName="scroll-fade-x"
          className="w-full shrink-0 md:w-auto"
        >
          <div
            className="flex w-max flex-row items-start justify-start gap-2 px-1 pt-1 pb-3 md:w-auto md:flex-col md:pb-1"
            role="tablist"
            aria-label={
              productName
                ? `Miniatures du produit ${productName}`
                : 'Miniatures du produit'
            }
          >
            {productImages.map((imageUrl, index) => (
              <ProductCarouselThumbnail
                key={imageUrl}
                layoutId={layoutId}
                index={index}
                className="relative size-14 shrink-0 inline-flex justify-center items-center rounded after:bg-primary/5 after:absolute after:inset-0"
                activeLayoutClassName="w-[calc(100%+6px)] h-[calc(100%+6px)]"
                id={`${layoutId}-thumb-${index}`}
                aria-label={
                  productName
                    ? `${productName}, photo ${index + 1}`
                    : `Photo ${index + 1}`
                }
                aria-controls={`${layoutId}-panel-${index}`}
              >
                <div className="relative size-full">
                  <Image
                    src={imageUrl}
                    sizes="56px"
                    fill
                    className="object-cover rounded-sm"
                    alt={
                      productName
                        ? `${productName}, miniature ${index + 1}`
                        : `Miniature ${index + 1}`
                    }
                  />
                </div>
              </ProductCarouselThumbnail>
            ))}
          </div>
        </ScrollArea>
        <ProductCarouselWrapper className="rounded overflow-hidden flex-1 min-w-0 [view-transition-class:morph] [view-transition-name:fiche-media]">
          {productImages.map((imageUrl, index) => (
            <ProductCarouselSlide
              key={imageUrl}
              className="size-full relative after:bg-primary/5 after:absolute after:inset-0"
              index={index}
              id={`${layoutId}-panel-${index}`}
              role="tabpanel"
              aria-labelledby={`${layoutId}-thumb-${index}`}
            >
              <Image
                src={imageUrl}
                fill
                className="object-cover"
                alt={
                  productName
                    ? `${productName}, photo ${index + 1}`
                    : `Photo ${index + 1}`
                }
                sizes="(min-width: 768px) 700px, 100vw"
                priority={index === 0}
              />
            </ProductCarouselSlide>
          ))}
        </ProductCarouselWrapper>
      </ProductCarousel>
    </div>
  );
}
