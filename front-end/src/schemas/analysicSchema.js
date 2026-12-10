import { z } from "zod";

const AnalysicSchema = z.object({
  contentType: z.enum(["Text", "Url"]),
  content: z.string().trim().min(1, "اكتب المحتوى الأول."),
});

export default AnalysicSchema