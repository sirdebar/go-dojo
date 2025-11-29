import { z } from "zod";

export const topicSchema = z.object({
  id: z.string(),
  titleRu: z.string(),
  titleEn: z.string(),
  descriptionRu: z.string(),
  descriptionEn: z.string(),
  order: z.number(),
  icon: z.string().optional(),
});

export const lessonSchema = z.object({
  id: z.string(),
  topicId: z.string(),
  titleRu: z.string(),
  titleEn: z.string(),
  contentRu: z.string(),
  contentEn: z.string(),
  order: z.number(),
});

export const insertTopicSchema = topicSchema.omit({ id: true });
export const insertLessonSchema = lessonSchema.omit({ id: true });

export type Topic = z.infer<typeof topicSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type InsertTopic = z.infer<typeof insertTopicSchema>;
export type InsertLesson = z.infer<typeof insertLessonSchema>;

export const users = {
  id: "",
  username: "",
  password: "",
};

export type User = typeof users;
export type InsertUser = Omit<User, "id">;
