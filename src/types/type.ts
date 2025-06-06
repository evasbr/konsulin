import { z } from "zod";

const userSchema = z.object({
  id_user: z.string(),
  email: z.string().email(),
  password: z.string().min(8),
  fullname: z.string(),
  "birth-date": z.string(),
  gender: z.enum(["MALE", "FEMALE"]),
  address: z.string(),
});

const businessSchema = z.object({
  name: z.string(),
  description: z.string(),
  category: z.string(),
  address: z.string(),
  isDigitalize: z.string(),
});

const productSchema = z.object({
  name: z.string(),
  type: z.string(),
  description: z.string(),
  price: z.number().nonnegative(),
});

const socialMediaSchema = z.object({
  type: z.string(),
  username: z.string(),
  profile: z.string().optional(),
  purpose: z.array(z.enum(["promotion", "selling", "testimony"])),
});

const dataSchema = z.object({
  user: userSchema,
  business: businessSchema,
  product: z.array(productSchema),
  "social-media": z.array(socialMediaSchema),
});

type User = z.infer<typeof userSchema>;
type Business = z.infer<typeof businessSchema>;
type SocialMedia = z.infer<typeof socialMediaSchema>;
type Data = z.infer<typeof dataSchema>;

export { userSchema, businessSchema, socialMediaSchema, dataSchema };

export type { User, Business, SocialMedia, Data };
