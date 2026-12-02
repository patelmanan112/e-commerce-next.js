import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Product name must be at least 2 characters")
    .max(120, "Product name must be under 120 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description must be under 1000 characters"),
  price: z.coerce
    .number()
    .positive("Price must be greater than 0")
    .max(1000000, "Price is too large"),
  category: z
    .string()
    .trim()
    .min(2, "Category is required"),
  stock: z.coerce
    .number()
    .int("Stock must be a whole number")
    .min(0, "Stock cannot be negative"),
  imageUrl: z
    .string()
    .trim()
    .min(1, "Image URL is required")
    .refine(
      (val) => val.startsWith("/") || val.startsWith("http://") || val.startsWith("https://"),
      "Image URL must start with /, http://, or https://"
    ),
});

export const partialProductSchema = productSchema.partial();

export type ProductFormValues = z.infer<typeof productSchema>;
