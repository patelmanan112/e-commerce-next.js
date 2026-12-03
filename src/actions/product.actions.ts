"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { auth } from "@/auth";
import {
  createProductInStore,
  deleteProductFromStore,
  replaceProductInStore,
} from "@/lib/services/product.service";
import { productSchema } from "@/lib/validations/product.schema";

export interface ProductActionState {
  success: boolean;
  message: string;
  errors?: {
    name?: string[];
    description?: string[];
    price?: string[];
    category?: string[];
    stock?: string[];
    imageUrl?: string[];
  };
  values?: {
    name?: string;
    description?: string;
    price?: string;
    category?: string;
    stock?: string;
    imageUrl?: string;
  };
}

function extractFormValues(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    price: String(formData.get("price") ?? ""),
    category: String(formData.get("category") ?? ""),
    stock: String(formData.get("stock") ?? ""),
    imageUrl: String(formData.get("imageUrl") ?? ""),
  };
}

async function ensureAdmin(): Promise<{ ok: true } | { ok: false; message: string }> {
  const session = await auth();
  if (!session?.user) {
    return { ok: false, message: "Authentication required." };
  }
  if (session.user.role !== "ADMIN") {
    return { ok: false, message: "Access denied. Admin privileges required." };
  }
  return { ok: true };
}

export async function createProductAction(
  _prevState: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  const values = extractFormValues(formData);
  const authCheck = await ensureAdmin();
  if (!authCheck.ok) {
    return { success: false, message: authCheck.message, values };
  }

  const parsed = productSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted validation errors.",
      errors: parsed.error.flatten().fieldErrors,
      values,
    };
  }

  try {
    const created = createProductInStore(parsed.data);
    revalidatePath("/products");
    revalidatePath("/admin");
    return {
      success: true,
      message: `Product "${created.name}" created (ID: ${created.id}).`,
    };
  } catch {
    return {
      success: false,
      message: "Failed to create product.",
      values,
    };
  }
}

export async function updateProductAction(
  id: string,
  _prevState: ProductActionState,
  formData: FormData
): Promise<ProductActionState> {
  const values = extractFormValues(formData);
  const authCheck = await ensureAdmin();
  if (!authCheck.ok) {
    return { success: false, message: authCheck.message, values };
  }

  const parsed = productSchema.safeParse(values);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted validation errors.",
      errors: parsed.error.flatten().fieldErrors,
      values,
    };
  }

  let updated = null;
  try {
    updated = replaceProductInStore(id, parsed.data);
  } catch {
    return {
      success: false,
      message: "Failed to update product.",
      values,
    };
  }

  if (!updated) {
    notFound();
  }

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteProductAction(
  id: string,
  prevState: ProductActionState
): Promise<ProductActionState> {
  void prevState;
  const authCheck = await ensureAdmin();
  if (!authCheck.ok) {
    return { success: false, message: authCheck.message };
  }

  let deleted = false;
  try {
    deleted = deleteProductFromStore(id);
  } catch {
    return { success: false, message: "Failed to delete product." };
  }

  if (!deleted) {
    return { success: false, message: "Product not found." };
  }

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  revalidatePath("/admin");
  redirect("/admin");
}
