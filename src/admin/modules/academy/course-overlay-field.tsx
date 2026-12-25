"use client";

import { Check } from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { Controller, useFormContext, useWatch } from "react-hook-form";

import { Field, FieldDescription, FieldLabel } from "@/admin/components/ui/field";
import type { ImageRef } from "@/admin/lib/cms/types/shared";
import { courseOverlayGradient, type CourseOverlay } from "@/lib/course-overlay";
import { cn } from "@/lib/utils";

const OPTIONS: { value: CourseOverlay; label: string; hint: string }[] = [
  { value: "strong", label: "Đậm", hint: "Ảnh sáng hoặc nhiều chi tiết sau chữ" },
  { value: "medium", label: "Vừa", hint: "Hợp với đa số ảnh" },
  { value: "light", label: "Nhẹ", hint: "Ảnh đã chừa khoảng trống cho chữ" },
];

/**
 * "Lớp phủ sau chữ": how dark the desktop course card gets behind its text. Each choice is a small copy of the card —
 * the course's own photo and name under that level's gradient (the same gradients as the site), so editors pick by
 * looking rather than by reading.
 */
export function CourseOverlayField({ name = "overlay" }: { name?: string }) {
  const { control } = useFormContext();
  const [image, title] = useWatch({ name: ["image", "title"] }) as [ImageRef | undefined, string | undefined];

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Field>
          <FieldLabel id={`${name}-label`}>Lớp phủ sau chữ</FieldLabel>
          <FieldDescription>
            Trên máy tính, chữ nằm trên nửa trái của ảnh. Chọn mức vừa đủ để chữ dễ đọc.
          </FieldDescription>
          <RadioGroupPrimitive.Root
            aria-labelledby={`${name}-label`}
            value={field.value}
            onValueChange={(value) => field.onChange(value)}
            className="grid gap-3 sm:grid-cols-3"
          >
            {OPTIONS.map((option) => (
              <RadioGroupPrimitive.Item
                key={option.value}
                value={option.value}
                className={cn(
                  "group/option flex flex-col gap-2 rounded-lg border p-2 text-left transition-colors outline-none",
                  "hover:border-foreground/30 focus-visible:ring-ring/50 focus-visible:ring-[3px]",
                  "data-[state=checked]:border-primary data-[state=checked]:ring-primary/25 data-[state=checked]:ring-2",
                )}
              >
                <CardPreview image={image} title={title} overlay={option.value} />
                <span className="flex items-center justify-between gap-2 px-0.5">
                  <span className="text-sm font-medium">{option.label}</span>
                  <span className="bg-primary text-primary-foreground hidden size-4 items-center justify-center rounded-full group-data-[state=checked]/option:flex">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                </span>
                <span className="text-muted-foreground px-0.5 text-xs leading-snug">{option.hint}</span>
              </RadioGroupPrimitive.Item>
            ))}
          </RadioGroupPrimitive.Root>
        </Field>
      )}
    />
  );
}

/** The desktop card in miniature (1080×560): photo, overlay, then stand-ins for the title, copy and the CTA. */
function CardPreview({ image, title, overlay }: { image?: ImageRef; title?: string; overlay: CourseOverlay }) {
  return (
    <span className="relative block aspect-[1080/560] w-full overflow-hidden rounded-md bg-neutral-900">
      {image?.url ? (
        // eslint-disable-next-line @next/next/no-img-element -- the CMS shows images with <img> (any host, no optimiser)
        <img src={image.url} alt="" className="absolute inset-0 size-full object-cover" draggable={false} />
      ) : null}
      <span aria-hidden className="absolute inset-0" style={{ backgroundImage: courseOverlayGradient[overlay] }} />
      <span aria-hidden className="absolute inset-y-[9%] left-[4%] flex w-[50%] flex-col gap-[5%]">
        <span className="truncate text-[9px] leading-tight font-extrabold text-white uppercase drop-shadow">
          {title || "Tên khóa học"}
        </span>
        <span className="flex flex-col gap-[3px]">
          <span className="h-[3px] w-full rounded-full bg-white/70" />
          <span className="h-[3px] w-[92%] rounded-full bg-white/70" />
          <span className="h-[3px] w-[70%] rounded-full bg-white/70" />
        </span>
        <span className="mt-auto h-[14%] w-[42%] rounded-full bg-[#fff4e9]" />
      </span>
    </span>
  );
}
