import { z } from "zod";

const text = z.string().trim().min(1);
const slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase kebab-case");
const httpsUrl = z.url({ protocol: /^https$/ });

const assetPath = z
  .string()
  .regex(
    /^\/media\/(?:[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.[a-zA-Z0-9]+$/,
    "Use /media/<filename> for an asset stored in app/content/assets",
  );

const mediaSchema = z
  .strictObject({
    src: z.union([assetPath, httpsUrl]),
    alt: z.string().trim(),
    width: z.number().int().positive().optional(),
    height: z.number().int().positive().optional(),
    decorative: z.boolean().optional(),
    caption: text.optional(),
    credit: text.optional(),
    description: text.optional(),
  })
  .refine(
    ({ alt, decorative }) =>
      decorative === true ? alt === "" : alt.length > 0,
    {
      path: ["alt"],
      message: "Supply alternative text, or use alt: '' with decorative: true",
    },
  )
  .refine(
    ({ width, height }) => (width === undefined) === (height === undefined),
    {
      path: ["width"],
      message: "Supply both intrinsic image dimensions together",
    },
  );

const coverSchema = mediaSchema
  .safeExtend({ compactSrc: assetPath.optional() })
  .refine(({ compactSrc, width }) => !compactSrc || (width ?? 0) > 768, {
    path: ["compactSrc"],
    message: "A 768px cover variant requires an original wider than 768px",
  });

const careerDate = z
  .string()
  .regex(
    /^\d{4}(?:-(0[1-9]|1[0-2]))?$/,
    "Use YYYY-MM, or YYYY when the month is unknown",
  );
const date = z.iso.date();
const stack = z.array(slug).min(1);
const shared = {
  slug,
  title: text,
  summary: text,
  status: z.enum(["draft", "published"]),
  seo: z
    .strictObject({ title: text.optional(), description: text.optional() })
    .optional(),
};

export const profileSchema = z.strictObject({
  name: text,
  title: text,
  introduction: text,
  github: httpsUrl,
  location: text.optional(),
  email: z.email().optional(),
  linkedin: httpsUrl.optional(),
  resumePdf: assetPath
    .refine(
      (value) => value.toLowerCase().endsWith(".pdf"),
      "Expected a PDF asset",
    )
    .optional(),
});

export const outcomeSchema = z.strictObject({
  summary: text,
  verified: z.literal(true, "Public outcomes must be verified"),
  metric: z
    .strictObject({
      value: z.number(),
      unit: text,
      timeframe: text,
      baseline: z.number().optional(),
    })
    .optional(),
});

export const experienceSchema = z
  .strictObject({
    employer: text,
    role: text,
    start: careerDate,
    end: careerDate.nullable(),
    responsibilities: z.array(text).min(1),
    outcomes: z.array(outcomeSchema).optional(),
    url: httpsUrl.optional(),
  })
  .refine(
    ({ start, end }) => {
      if (end === null) return true;
      const earliestStart = start.length === 4 ? start + "-01" : start;
      const latestEnd = end.length === 4 ? end + "-12" : end;
      return latestEnd >= earliestStart;
    },
    {
      path: ["end"],
      message: "End month must be on or after the start month",
    },
  );

export const technologySchema = z.strictObject({
  id: slug,
  name: text,
  group: text,
  url: httpsUrl.optional(),
});

export const projectSchema = z
  .strictObject({
    ...shared,
    category: z.enum([
      "SaaS",
      "Enterprise Applications",
      "AI Engineering",
      "Infrastructure",
      "Open Source",
    ]),
    stack,
    cover: coverSchema.optional(),
    socialImage: mediaSchema.optional(),
    featuredOrder: z.number().int().nonnegative().optional(),
    lifecycle: text.optional(),
    links: z.array(z.strictObject({ label: text, url: httpsUrl })).optional(),
    media: z.array(mediaSchema).optional(),
    outcomes: z.array(outcomeSchema).optional(),
    architecture: z
      .strictObject({
        explanation: text,
        diagram: mediaSchema.optional(),
      })
      .optional(),
    decisions: z
      .array(
        z.strictObject({
          title: text,
          decision: text,
          rationale: text,
          tradeoffs: text.optional(),
        }),
      )
      .optional(),
    repository: z
      .discriminatedUnion("visibility", [
        z.strictObject({ visibility: z.literal("private") }),
        z.strictObject({ visibility: z.literal("public"), url: httpsUrl }),
      ])
      .optional(),
  })
  .superRefine((project, ctx) => {
    if (project.status === "published") {
      for (const field of ["cover", "socialImage"] as const) {
        if (!project[field]) {
          ctx.addIssue({
            code: "custom",
            path: [field],
            message: "Required for a published project",
          });
        }
      }
    }
  });

export const articleSchema = z
  .strictObject({
    ...shared,
    publishedAt: date.optional(),
    updatedAt: date.optional(),
    tags: z.array(text).optional(),
    socialImage: mediaSchema.optional(),
  })
  .superRefine((article, ctx) => {
    if (article.status === "published" && !article.publishedAt) {
      ctx.addIssue({
        code: "custom",
        path: ["publishedAt"],
        message: "Required for a published article",
      });
    }
    if (
      article.updatedAt &&
      (!article.publishedAt || article.updatedAt < article.publishedAt)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["updatedAt"],
        message: "Requires a publication date on or before the update date",
      });
    }
  });

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Technology = z.infer<typeof technologySchema>;
export type Article = z.infer<typeof articleSchema>;
export type Outcome = z.infer<typeof outcomeSchema>;

export type ContentCollection = "projects" | "writing";
export type ContentEntry<T> = {
  metadata: T;
  pathname: string;
  source: string;
  body: string;
};
export type ContentHeading = { id: string; label: string; level: 2 | 3 };

export type PublicEntry<T> = Omit<ContentEntry<T>, "source" | "body"> & {
  html: string;
  headings?: ContentHeading[];
  readingMinutes?: number;
};
