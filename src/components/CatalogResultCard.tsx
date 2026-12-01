import { Link } from "@tanstack/react-router";
import { priceRange } from "@/lib/products";
import { altForProduct } from "@/lib/image-alt";
import { getHomeAloneEditionName, getHomeAloneGarment, getHomeAlonePreview } from "@/lib/home-alone-area-codes";
import type { CatalogMatch } from "@/lib/catalog-search";

export function CatalogResultCard({ match }: { match: CatalogMatch }) {
  const { product: p, area } = match;
  const garment = getHomeAloneGarment(p.slug);
  const first = p.variants[0];
  const name = area && garment ? getHomeAloneEditionName(area, garment) : p.name;
  const image = (area && garment ? getHomeAlonePreview(area, garment, "Black") : null) ?? p.coverImage ?? first?.image ?? p.image;
  const { min, max } = priceRange(p);
  const price = min === max ? `$${min}` : `From $${min}`;
  return (
    <Link to="/product/$slug" params={{ slug: p.slug }} search={area ? { area } : {}} className="group block bg-card border border-border rounded-sm overflow-hidden hover:border-primary transition-colors">
      <img src={image} alt={area ? name : altForProduct(p, first?.label ?? "")} loading="lazy" className={`w-full aspect-[3/4] ${p.wideImage ? "object-contain" : "object-cover"}`} />
      <span className="block p-3 min-w-0">
        <span className="block text-xs sm:text-sm font-bold uppercase tracking-wide leading-tight text-white group-hover:text-primary">{name}</span>
        <span className="block mt-1 text-sm text-muted-foreground">{price}</span>
      </span>
    </Link>
  );
}
