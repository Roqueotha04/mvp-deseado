import { z } from "zod";
import {
  checkbox,
  optionalNonNegativeInteger,
  optionalPriceInCents,
  optionalText,
  requiredPriceInCents,
  requiredText,
} from "@/lib/validation";

export const productInputSchema = z.object({
  name: requiredText("Ingresá el nombre del producto"),
  description: optionalText,
  caffeineMg: optionalNonNegativeInteger,
  volumeMl: optionalNonNegativeInteger,
  retailPriceCents: requiredPriceInCents,
  wholesalePriceCents: optionalPriceInCents,
  imageUrl: z.preprocess(
    (value) => (typeof value === "string" && value.trim() !== "" ? value.trim() : null),
    z.url({ error: "Tiene que ser un link válido (https://…)" }).nullable(),
  ),
  isActive: checkbox,
});

export type ProductInput = z.infer<typeof productInputSchema>;

export function parseProductForm(formData: FormData) {
  return productInputSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
    caffeineMg: formData.get("caffeineMg"),
    volumeMl: formData.get("volumeMl"),
    retailPriceCents: formData.get("retailPrice"),
    wholesalePriceCents: formData.get("wholesalePrice"),
    imageUrl: formData.get("imageUrl"),
    isActive: formData.get("isActive"),
  });
}
