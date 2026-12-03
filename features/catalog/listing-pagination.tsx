import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import type { CatalogFilters } from '@/types/catalog';

/** Première, dernière, et les voisines de la page courante : le reste devient « … ». */
function getPageNumbers(currentPage: number, totalPages: number) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  return pages.reduce<(number | 'ellipsis')[]>((acc, page) => {
    if (
      page === 1 ||
      page === totalPages ||
      (page >= currentPage - 1 && page <= currentPage + 1)
    ) {
      acc.push(page);
      return acc;
    }
    if (acc[acc.length - 1] !== 'ellipsis') acc.push('ellipsis');
    return acc;
  }, []);
}

function buildUrl(basePath: string, page: number, filters: CatalogFilters) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value && key !== 'page') params.set(key, value);
  }
  if (page > 1) params.set('page', String(page));
  return params.size ? `${basePath}?${params}` : basePath;
}

/** Pagination numérotée, reprise de `components/listing-pagination.tsx` (YNS, MIT). */
export function ListingPagination({
  basePath,
  currentPage,
  totalPages,
  filters,
}: {
  basePath: string;
  currentPage: number;
  totalPages: number;
  filters: CatalogFilters;
}) {
  if (totalPages <= 1) return null;

  return (
    <Pagination className="mt-12">
      <PaginationContent>
        {currentPage > 1 && (
          <PaginationItem>
            <PaginationPrevious href={buildUrl(basePath, currentPage - 1, filters)} />
          </PaginationItem>
        )}
        {getPageNumbers(currentPage, totalPages).map((page, index) =>
          page === 'ellipsis' ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={page}>
              <PaginationLink
                href={buildUrl(basePath, page, filters)}
                isActive={page === currentPage}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}
        {currentPage < totalPages && (
          <PaginationItem>
            <PaginationNext href={buildUrl(basePath, currentPage + 1, filters)} />
          </PaginationItem>
        )}
      </PaginationContent>
    </Pagination>
  );
}
